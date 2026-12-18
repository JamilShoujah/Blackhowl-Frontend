'use client';

import { useEffect } from 'react';

// The one script behind the page's motion (the moves themselves are CSS, in app/motion).
// It marks what the visitor has not reached yet, and marks it again as it arrives:
//   data-reveal elements get data-seen='no', then 'yes' with --order (and --line on headlines);
//   data-live hosts get 'on' or 'off' as they enter and leave the screen;
//   photos still loading get data-loaded='no', then 'yes'.
// It only ever writes those attributes and variables, never className, so a React re-render
// cannot undo it. Three observers for the whole page, no scroll listener.
const Motion = () => {
  useEffect(() => {
    // 1. Photos: any img marked data-loaded='no' (by this script or by a component) is flipped when
    //    it arrives. load and error do not bubble, so listen in the capture phase. This runs even
    //    with reduced motion, because the lightbox relies on it.
    const loaded = ({ target }: Event) => {
      if (target instanceof HTMLImageElement && target.dataset.loaded === 'no') target.dataset.loaded = 'yes';
    };
    document.addEventListener('load', loaded, true);
    document.addEventListener('error', loaded, true);
    const unlisten = () => {
      document.removeEventListener('load', loaded, true);
      document.removeEventListener('error', loaded, true);
    };

    // 2. Reduced motion: stop here. Nothing is ever armed, so nothing is hidden.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return unlisten;

    // 3. Looping decoration rests while it is off screen. Its own observer: the reveal margin
    //    below would freeze a marquee that is still visible at the bottom of the screen. One pixel
    //    in, because the ticker starts exactly on the bottom edge of the screen, and an element
    //    that only touches the edge would count as on screen and run unseen under the intro.
    const live = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) (target as HTMLElement).dataset.live = isIntersecting ? 'on' : 'off';
      },
      { rootMargin: '-1px' },
    );
    document.querySelectorAll('[data-live]').forEach((el) => live.observe(el));

    // 4. Reveals: once, then forgotten.
    const show = (entries: IntersectionObserverEntry[]) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        const el = target as HTMLElement;
        if (!isIntersecting || el.dataset.seen !== 'no') continue;
        if (el.dataset.reveal === 'lines') {
          // Number the lines now, when the breakpoint and the loaded font are both final.
          let line = -1;
          let last = NaN;
          el.querySelectorAll<HTMLElement>('.word').forEach((word) => {
            if (word.offsetTop !== last) {
              last = word.offsetTop;
              line += 1;
            }
            word.style.setProperty('--line', String(line));
          });
        }
        // Neighbours that arrive together follow one another; capped so nothing waits long.
        el.style.setProperty('--order', String(Math.min(order++, 3)));
        el.dataset.seen = 'yes';
        reveal.unobserve(el);
        resting.unobserve(el);
      }
    };
    //    A piece is revealed as it rises past a line a tenth of the screen above the bottom edge.
    const reveal = new IntersectionObserver(show, { rootMargin: '0px 0px -10% 0px' });
    //    The page can also stop with a piece under that line (a link in the header glides to a
    //    section and rests there), where it would wait, on screen and unseen, for the next
    //    scroll. So a piece is revealed as well a moment after most of it has come on screen. A
    //    piece on its way up the page has usually reached the line by then; a short one, scrolled
    //    slowly, is revealed a little under it. Six tenths and not all of it: a waiting piece
    //    sits a little low, and the project rail cuts that part off.
    const resting = new IntersectionObserver(
      (entries) => {
        const mostly = entries.filter((entry) => entry.intersectionRatio >= 0.6);
        if (mostly.length) window.setTimeout(() => show(mostly), 400);
      },
      { threshold: 0.6 },
    );

    //    A control that takes focus inside something still unrevealed (it can sit in the bottom
    //    tenth of the screen, under the reveal line, without the page scrolling) is revealed there
    //    and then: a keyboard visitor must never land on a button they cannot see.
    const focused = ({ target }: FocusEvent) => {
      const el = target instanceof Element && target.closest<HTMLElement>('[data-seen="no"]');
      if (!el) return;
      el.dataset.seen = 'yes';
      reveal.unobserve(el);
      resting.unobserve(el);
    };
    document.addEventListener('focusin', focused);

    // 5. Arm only what the visitor has not seen and can still reach.
    //    A link to a section (#projects) is still gliding there when this runs (html scrolls
    //    smoothly), so the page looks like it is at the top. Same rule as the intro gate: a deep
    //    link gets the page fully in place and no reveals.
    const deep = location.hash.length > 1;
    const fold = innerHeight;
    const reach = document.documentElement.scrollHeight - fold * 0.25;
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      const { top, left } = el.getBoundingClientRect();
      // Not armed: anything on or above the screen (top), a card parked off the right edge of a
      // swipe rail (left), and anything in the last quarter-screen of the page (reach), which
      // could sit inside the observer's bottom margin for ever and stay hidden.
      if (!deep && !el.dataset.seen && top >= fold - 1 && left < innerWidth && top + scrollY < reach) el.dataset.seen = 'no';
      if (el.dataset.seen === 'no') {
        reveal.observe(el);
        resting.observe(el);
      }
    });
    if (!deep) {
      document.querySelectorAll<HTMLImageElement>('main img:not(.hero-photo)').forEach((img) => {
        if (!img.complete && img.getBoundingClientRect().top >= fold) img.dataset.loaded = 'no';
      });
    }

    // Do NOT un-arm on cleanup: React strict mode runs the effect twice in dev, and the second
    // run re-observes whatever is still 'no'.
    return () => {
      unlisten();
      document.removeEventListener('focusin', focused);
      live.disconnect();
      reveal.disconnect();
      resting.disconnect();
    };
  }, []);

  return null;
};

export default Motion;
