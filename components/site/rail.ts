// The engine behind the "Our projects" carousel. Plain TypeScript, no React: Projects.tsx
// renders the cards and starts this once they are on the page.
//
// The rail never scrolls. It owns one number, pos: how far the row has moved along, measured in
// px from the middle of the first card to the middle of the screen. Everything that moves the
// rail (the drift, a finger, the wheel, an arrow, the keyboard) changes that one number, and each
// frame writes it to the list as a single transform. Two earlier rails mixed a transform with
// native scrolling, and the two offsets could never be kept in step.
//
// The row is the set of cards with a few copies before and after it. pos wraps in the middle of
// a gap, a whole set at a time, so the card in the middle of the screen is always a real one and
// only its neighbours are ever copies.

// Pace
const CARD_S = 12; // seconds for the drift to carry one card past
const TAU = 0.7; // seconds: how softly the rail's speed eases towards where it is heading
const DT_MAX = 0.05; // seconds: the most one frame counts for (a sleeping tab, a phone saving power)

// A finger or a mouse
const SLOP = 8; // px of sideways travel before a press becomes a drag
const FLING_WINDOW = 100; // ms of the finger's path kept, to read its speed as it lets go
const FLING_STALE = 80; // ms: a finger that rested this long before lifting has placed the rail
const FLING_MAX = 2.5; // screen widths per second: the fastest a release may throw the rail
const PLACE_SPEED = 60; // px/s: a slower release has placed the rail, not thrown it
const REST_MS = 2000; // the rail stays put this long after it was placed, wheeled or stepped
const CLICK_GUARD = 350; // ms in which a click is swallowed after a drag, or after a press on a flying rail

// A step: an arrow, a card taking keyboard focus, the stop button
const GLIDE_MS = 700;
const GLIDE_MAX = 2; // cards: a longer way is cut to one card away, then glided
const SETTLE_SPEED = 8; // px/s: once a stopped rail is this slow...
const SETTLE_IDLE = 200; // ...and nothing has touched it for this many ms, it glides onto the nearest card

// The lights. The card in the middle of the screen is lit and the others stand in the dark.
const SEEN_RATIO = 0.3; // how much of the rail must be on screen before the lights' clock starts
const HOUSE_DELAY = 0.9; // seconds the rail waits, fully lit and still, when it first arrives
const HOUSE_S = 1.4; // seconds for the lights to go down
const PLATEAU = 0.3; // cards: fully lit within this distance of the middle...
const PASS = 0.4; // ...and dark this much further out; between, two cards share the light
const SHADE = 0.68; // how dark a dark card's photo is (the opacity of the coal over it)
const ZOOM = 0.06; // a dark photo sits this much closer
const NAME_FLOOR = 0.5; // opacity of a dark card's name
const META_LIFT = 8; // px the year and role sink as they fade out
const Q_LO = 1; // cards per second: slower than this the spot is full...
const Q_HI = 2.5; // ...faster than this it is out, so cards flying past do not flicker
const Q_TAU = 0.18; // seconds: how fast the spot follows that
const EPS = 0.004; // the smallest change in a card's light worth writing

export const mod = (a: number, n: number) => ((a % n) + n) % n;

const clamp = (x: number, lo: number, hi: number) => Math.min(Math.max(x, lo), hi);

const smoothstep = (lo: number, hi: number, x: number) => {
  const t = clamp((x - lo) / (hi - lo), 0, 1);

  return t * t * (3 - 2 * t);
};

// Measured, never assumed and never rounded: the card's width comes from CSS and can carry a
// fraction of a pixel (a zoomed page, a browser that cannot round it there), and that fraction
// times the number of cards would show as a jump at the wrap.
const measure = (rail: HTMLElement) => {
  const track = rail.firstElementChild as HTMLElement;
  const cardW = track.firstElementChild!.getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const vw = rail.clientWidth;
  const S = cardW + gap;

  // copies on each side: enough to reach the edge of the screen from a card half a step off the middle
  return { vw, cardW, S, k: Math.ceil((vw / 2 + gap / 2) / S) };
};

// How many copies of the set this screen needs on each side.
export const railCopies = (rail: HTMLElement) => measure(rail).k;

// memory belongs to the caller: where the rail was (in cards) and how far the lights' clock had
// run. It is read here and written back on destroy, so a restart (a new screen size needs more
// copies, so the cards are rendered again) carries on from the same card and does not replay
// the lights going down.
export const startRail = (
  section: HTMLElement,
  memory: { at: number; house: number },
  on: { seen(): void; copies(k: number): void },
) => {
  const rail = section.querySelector<HTMLElement>('.project-rail')!;
  const track = rail.firstElementChild as HTMLElement;
  const count = section.querySelector<HTMLElement>('.project-count span');
  const cards = Array.from(track.children, (li) => ({
    li: li as HTMLElement,
    img: li.querySelector<HTMLElement>('.project-image'),
    shade: li.querySelector<HTMLElement>('.project-shade')!,
    name: li.querySelector<HTMLElement>('.project-name')!,
    meta: li.querySelector<HTMLElement>('.project-meta')!,
    dark: 0, // how dark it was last drawn: 0 lit (how the CSS leaves it), 1 dark
  }));
  const k = track.querySelectorAll(':scope > [inert]').length / 2;
  const n = cards.length - 2 * k;

  let { vw, cardW, S } = measure(rail);
  let W = n * S; // one whole set
  let F = vw / 2; // the focus line: the middle of the screen

  let pos = memory.at * S;
  let drawn = pos; // pos at the end of the last frame
  let placed = NaN; // the offset last written to the list
  let v = 0; // px/s; positive carries the cards right to left
  let glide: { from: number; to: number; t0: number } | null = null;
  let drag: { id: number; x0: number; y0: number; pos0: number; active: boolean; path: { t: number; x: number }[] } | null = null;
  let pressed = false;
  // a card may already show its focus ring: a restart happens under the keyboard too
  let focusHeld = track.querySelector('.project-frame:focus-visible') !== null;
  let stopped = false;
  let open = false;
  let restUntil = 0;
  let lastInput = 0;
  let clickGuardUntil = 0;
  let house = memory.house; // seconds the rail has been watched
  let seen = false;
  let Q = 1; // how much of the spot is up: 1, or less while the cards fly
  let shown = -1; // the card the counter names
  let lo = 0; // the cards being lit: on screen, plus one step either side
  let hi = -1;
  let raf = 0;
  let then = 0;

  // Moves everything that is measured along the row by the same amount: the wrap, in one go.
  const shift = (d: number) => {
    pos += d;
    drawn += d;
    if (glide) {
      glide.from += d;
      glide.to += d;
    }
    if (drag) drag.pos0 += d;
  };

  // A jump that is not movement: the lights must not read it as cards flying past.
  const cut = (to: number) => {
    drawn += to - pos;
    pos = to;
  };

  const place = () => {
    const x = F - cardW / 2 - k * S - pos;

    if (x !== placed) {
      // never rounded: whole pixels would make a slow drift step
      track.style.transform = `translate3d(${x}px,0,0)`;
      placed = x;
    }
  };

  const glideTo = (to: number, shortest = false) => {
    if (drag) return; // the hand has the rail: a step asked for now is dropped

    let d = to - pos;

    // either way round the loop
    if (shortest) d = mod(d + W / 2, W) - W / 2;
    if (Math.abs(d) > GLIDE_MAX * S) {
      cut(pos + d - Math.sign(d) * S);
      d = Math.sign(d) * S;
    }
    glide = { from: pos, to: pos + d, t0: performance.now() };
    v = 0;
  };

  // A card's look depends only on where it stands, the house lights (H) and the spot (Q), so a
  // copy and the card it copies look the same at the moment one replaces the other.
  const light = (H: number) => {
    const c = k + pos / S; // the place in the row that is on the focus line
    const reach = vw / (2 * S) + 1; // what is on screen, plus one step
    const from = Math.max(0, Math.ceil(c - reach));
    const to = Math.min(cards.length - 1, Math.floor(c + reach));

    for (let j = lo; j <= hi; j++) if (j < from || j > to) delete cards[j].li.dataset.near;
    for (let j = from; j <= to; j++) {
      const card = cards[j];

      if (j < lo || j > hi) card.li.dataset.near = '';

      // 1 lit to 0 dark; the two cards either side of the focus line always add up to 1
      const L = 1 - smoothstep(PLATEAU, PLATEAU + PASS, Math.abs(j - c));
      const D = H * (1 - L * Q);

      // the two ends are always written exactly, however small the last change
      if (Math.abs(D - card.dark) < EPS && !((D === 0 || D === 1) && D !== card.dark)) continue;
      card.dark = D;
      card.shade.style.opacity = `${SHADE * D}`;
      if (card.img) card.img.style.transform = `scale(${1 + ZOOM * D})`;
      // The lit card is in colour; it drains to black and white as it leaves the middle.
      if (card.img) card.img.style.filter = `grayscale(${D})`;
      card.name.style.opacity = `${1 - (1 - NAME_FLOOR) * D}`;
      card.meta.style.opacity = `${1 - D}`;
      card.meta.style.translate = `0 ${META_LIFT * D}px`;
    }
    lo = from;
    hi = to;

    const i = mod(Math.round(pos / S), n);

    if (i !== shown && count) {
      count.textContent = String(i + 1).padStart(2, '0');
      shown = i;
    }
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);

    const dt = Math.min((now - then) / 1000, DT_MAX);

    then = now;
    if (dt <= 0) return;
    if (seen) house += dt;

    if (drag?.active) {
      // the finger has the rail: pointermove writes pos
    } else if (glide) {
      const t = clamp((now - glide.t0) / GLIDE_MS, 0, 1);

      pos = glide.from + (glide.to - glide.from) * (1 - (1 - t) ** 5); // the page's --ease-arrive
      if (t === 1) {
        glide = null;
        v = 0;
        restUntil = now + REST_MS;
      }
    } else {
      // The flywheel: the speed eases towards the drift, or towards nothing while held.
      const hold = stopped || pressed || focusHeld || open || house < HOUSE_DELAY || now < restUntil;

      v += ((hold ? 0 : S / CARD_S) - v) * (1 - Math.exp(-dt / TAU));
      pos += v * dt;

      // Stopped means resting on a card: after a drag or the wheel, come to the nearest one.
      const rest = Math.round(pos / S) * S;

      if (stopped && !pressed && Math.abs(v) < SETTLE_SPEED && now - lastInput > SETTLE_IDLE && Math.abs(pos - rest) > 0.5) {
        glideTo(rest);
      }
    }

    // How fast the cards are passing, in cards per second. A glide is a deliberate step: full spot.
    const speed = glide ? 0 : Math.abs(pos - drawn) / dt / S;
    const laps = Math.floor((pos + S / 2) / W);

    if (laps) shift(-laps * W);
    drawn = pos;
    place();

    Q += (1 - smoothstep(Q_LO, Q_HI, speed) - Q) * (1 - Math.exp(-dt / Q_TAU));
    if (Q > 0.999) Q = 1;
    light(smoothstep(0, 1, (house - HOUSE_DELAY) / HOUSE_S));
  };

  const off = new AbortController();
  const listen = <K extends keyof GlobalEventHandlersEventMap>(
    target: EventTarget,
    type: K,
    listener: (event: GlobalEventHandlersEventMap[K]) => void,
    options?: AddEventListenerOptions,
  ) => target.addEventListener(type, listener as EventListener, { signal: off.signal, ...options });

  // A press stops the rail at once. It is not a drag yet: it may be a tap, or the start of an
  // up-and-down scroll, which the browser takes over and reports as pointercancel.
  listen(rail, 'pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    // Catching the rail in flight only stops it: the tap that does so opens nothing.
    if (Math.abs(v) > PLACE_SPEED) clickGuardUntil = event.timeStamp + CLICK_GUARD;
    pressed = true;
    v = 0;
    glide = null;
    drag = { id: event.pointerId, x0: event.clientX, y0: event.clientY, pos0: pos, active: false, path: [] };
  });

  listen(rail, 'pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;

    const dx = event.clientX - drag.x0;

    if (!drag.active) {
      if (Math.abs(dx) <= SLOP || Math.abs(dx) <= Math.abs(event.clientY - drag.y0)) return;
      drag.active = true;
      // from here every move comes to the rail, wherever the pointer goes
      rail.setPointerCapture(drag.id);
      rail.dataset.dragging = '';
      // start from where the pointer is now, so the rail never jumps: not by the slop, and not
      // by however far a press had wandered before it turned sideways
      drag.x0 = event.clientX;
    }
    pos = drag.pos0 - (event.clientX - drag.x0);
    drag.path.push({ t: event.timeStamp, x: event.clientX });
    while (event.timeStamp - drag.path[0].t > FLING_WINDOW) drag.path.shift();
  });

  const release = (event: Event) => {
    if (!drag || (event instanceof PointerEvent && event.pointerId !== drag.id)) return;

    const now = event.timeStamp;

    // Let go while dragging: the rail keeps the finger's speed, and the flywheel eases it back
    // into the drift. Anything else that ends a press (the browser took the gesture) just lets go.
    if (drag.active && event.type === 'pointerup') {
      const first = drag.path[0];
      const last = drag.path[drag.path.length - 1];
      const fling = last.t > first.t && now - last.t <= FLING_STALE ? (-(last.x - first.x) / (last.t - first.t)) * 1000 : 0;

      v = clamp(fling, -FLING_MAX * vw, FLING_MAX * vw);
      clickGuardUntil = now + CLICK_GUARD;
      if (Math.abs(v) < PLACE_SPEED) {
        v = 0;
        restUntil = now + REST_MS;
      }
    }
    pressed = false;
    drag = null;
    delete rail.dataset.dragging;
    lastInput = now;
  };
  listen(window, 'pointerup', release);
  listen(window, 'pointercancel', release);
  // iOS Safari has not always reported a press that turned into a scroll as cancelled
  // (WebKit bug 240917); the touch's own end always arrives.
  listen(window, 'touchend', release);
  listen(window, 'touchcancel', release);
  // A second finger means a pinch, which is the browser's.
  listen(window, 'touchstart', (event) => {
    if (event.touches.length > 1) release(event);
  });
  // A press that opens the browser's menu never reports its release.
  listen(rail, 'contextmenu', release);

  // With a mouse, a press on a photo would otherwise start dragging the photo itself.
  listen(rail, 'dragstart', (event) => event.preventDefault());

  // In the capture phase, so this runs before any card's own click.
  listen(
    rail,
    'click',
    (event) => {
      if (event.timeStamp < clickGuardUntil) {
        event.stopPropagation();
        event.preventDefault();

        return;
      }

      // A copy is inert and takes no clicks, so a click on one lands on the list behind it.
      // Work out which card stands there and pass the click to the real one.
      if ((event.target as Element).closest('button')) return;

      const frame = cards[0].li.firstElementChild!.getBoundingClientRect(); // every frame has this top and height
      const x = event.clientX - rail.getBoundingClientRect().left - (F - cardW / 2 - pos); // from the first card's left edge
      const j = Math.floor(x / S);

      if (x - j * S < cardW && event.clientY >= frame.top && event.clientY < frame.bottom) {
        cards[k + mod(j, n)].li.querySelector('button')?.click();
      }
    },
    { capture: true },
  );

  // A sideways wheel (or Shift and the wheel) moves the rail; an up-and-down one is the page's.
  listen(
    rail,
    'wheel',
    (event) => {
      const shifted = event.shiftKey && !event.deltaX;
      const sx = shifted ? event.deltaY : event.deltaX;

      if (Math.abs(sx) <= (shifted ? 0 : Math.abs(event.deltaY))) return;
      // ours: this is also what keeps a sideways swipe on a trackpad from becoming the browser's Back
      event.preventDefault();
      pos += sx * (event.deltaMode === 1 ? 16 : 1);
      glide = null;
      v = 0;
      restUntil = event.timeStamp + REST_MS;
      lastInput = event.timeStamp;
    },
    { passive: false },
  );

  // Only a card the Tab key reached holds the rail. Closing the lightbox with Escape after a
  // mouse click also leaves a ring on the card, and that must not stop the rail for good.
  let tabbed = focusHeld; // a ring already showing as the rail starts is the keyboard's
  listen(window, 'keydown', (event) => {
    if (event.key === 'Tab') tabbed = true;
  });
  listen(window, 'pointerdown', () => {
    tabbed = false;
  });

  // A card the keyboard reaches glides into the spot, and the rail holds for as long as it shows
  // its focus ring. Focus on the buttons above does not hold it, so pressing play there shows.
  listen(section, 'focusin', ({ target }) => {
    const slot = (target as Element).matches('.project-frame:focus-visible')
      ? cards.findIndex(({ li }) => li.contains(target as Node))
      : -1;

    focusHeld = slot >= 0 && tabbed;
    // Not while the lightbox is open. As it closes, focus comes back to the card that opened it
    // and is passed on to the one last looked at (Projects.tsx); the rail already stands on
    // that one, and following focus there and back would show.
    if (focusHeld && !open) glideTo((slot - k) * S, true);
  });
  listen(section, 'focusout', ({ relatedTarget }) => {
    if (!section.contains(relatedTarget as Node | null)) focusHeld = false;
  });

  // Safari before 16 has no overflow: clip. There the rail is still a (hidden) scroller: it keeps
  // any scroll it had as a plain rail, and focus can scroll it again.
  rail.scrollLeft = 0;
  listen(rail, 'scroll', () => {
    rail.scrollLeft = 0;
  });

  // The loop runs only while the rail is on screen. A hidden tab pauses it by itself.
  const watcher = new IntersectionObserver(
    (entries) => {
      // The newest entry: a quick in-and-out arrives as several in one call, oldest first.
      const entry = entries[entries.length - 1];

      if (!entry.isIntersecting) {
        cancelAnimationFrame(raf);
        raf = 0;

        return;
      }
      on.seen();
      if (entry.intersectionRatio >= SEEN_RATIO) seen = true;
      if (!raf) {
        then = performance.now();
        raf = requestAnimationFrame(frame);
      }
    },
    { threshold: [0, SEEN_RATIO] },
  );
  watcher.observe(rail);

  // A new screen size: the same card stays in the middle, at the new measure.
  const sizes = new ResizeObserver(() => {
    const was = S;
    const next = measure(rail);

    ({ vw, cardW, S } = next);
    W = n * S;
    F = vw / 2;
    pos *= S / was;
    drawn *= S / was;
    if (glide) {
      glide.from *= S / was;
      glide.to *= S / was;
    }
    if (drag) drag.pos0 *= S / was;
    place();
    // The caller renders the new number of copies and starts the rail again.
    if (next.k !== k) on.copies(next.k);
  });
  sizes.observe(rail);

  place();
  // A restart must not show a frame with the house lights up. (On first arrival they are up,
  // and nothing is written until the rail is seen.)
  if (house > HOUSE_DELAY) light(smoothstep(0, 1, (house - HOUSE_DELAY) / HOUSE_S));

  return {
    // To the next card's centre, wherever the rail is; presses made while it glides add up.
    arrow(dir: 1 | -1) {
      const at = (glide ? glide.to : pos) / S;

      glideTo((dir > 0 ? Math.floor(at + 0.01) + 1 : Math.ceil(at - 0.01) - 1) * S);
    },
    set(next: { stopped: boolean; open: boolean }) {
      open = next.open;
      if (next.stopped === stopped) return;
      stopped = next.stopped;
      // Stopping comes to rest on a card. Starting again starts now, whatever rest was owed.
      if (stopped) glideTo(Math.round((glide ? glide.to : pos) / S) * S);
      else restUntil = 0;
    },
    // Brings a card into the spot: glided, or in one cut while the lightbox covers the rail.
    show(index: number, instantly = false) {
      if (!instantly) {
        glideTo(index * S, true);
      } else {
        cut(index * S);
        v = 0;
        glide = null;
      }
    },
    destroy() {
      off.abort();
      watcher.disconnect();
      sizes.disconnect();
      cancelAnimationFrame(raf);
      memory.at = pos / S;
      memory.house = house;
      // Back to how the CSS has it.
      track.style.transform = '';
      delete rail.dataset.dragging;
      for (const card of cards) {
        delete card.li.dataset.near;
        card.shade.style.opacity = '';
        if (card.img) card.img.style.transform = card.img.style.filter = '';
        card.name.style.opacity = '';
        card.meta.style.opacity = '';
        card.meta.style.translate = '';
      }
    },
  };
};
