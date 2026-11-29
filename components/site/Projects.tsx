'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, Pause } from 'lucide-react';
import { type CSSProperties, type RefObject, useEffect, useRef, useState } from 'react';
import { type Project, type ProjectImage, projects } from '@/lib/content';
import Headline from './Headline';
import Overlay from './Overlay';

type ViewableProject = Project & { image: string; width: number; height: number };

// Projects with a photo open in the overlay; the rest are listed after them until their photo arrives.
const viewable = projects.filter((project): project is ViewableProject =>
  Boolean(project.image && project.width && project.height),
);
const awaitingPhoto = projects.filter((project) => !viewable.includes(project as ViewableProject));

// How wide a lightbox photo is on screen, so the browser asks for an optimised file of that
// size (the originals run to 3 MB and 4000px). On a phone this is deliberately the card's own
// 82vw, so the tapped photo resolves to the same file the rail already loaded and opens from cache.
const lightboxSizes = '(min-width: 1024px) 70vw, (min-width: 640px) 100vw, 82vw';

// Left alone, the rail drifts: slowly and without a break, one card's width every CARD_MS.
const CARD_MS = 12000;
// After the visitor lets go of the rail, it rests this long before it drifts again.
const IDLE_MS = 4000;

// One card's width plus the gap.
const cardStep = (rail: HTMLElement) => {
  const card = rail.querySelector('li');

  return card ? card.clientWidth + (parseFloat(getComputedStyle(card.parentElement!).columnGap) || 0) : 0;
};

// The drift is an animation on the list inside the rail (a transform, so it is as smooth as the
// screen allows); the visitor's own scrolling is the rail's scroll position. Only one of the two
// holds the offset at a time. This hands it from the animation to the rail and ends the
// animation, in the same frame, so nothing jumps.
const settle = (rail: HTMLElement, drift: RefObject<Animation | null>) => {
  if (!drift.current) {
    return;
  }

  const offset = -new DOMMatrixReadOnly(getComputedStyle(rail.firstElementChild!).transform).m41;
  drift.current.cancel();
  drift.current = null;
  rail.scrollLeft += offset;
};

// An arrow moves the rail to the next card's edge, wherever the drift or a swipe left it.
const scrollToCard = (rail: HTMLElement, direction: number) => {
  const step = cardStep(rail);

  if (!step) {
    return;
  }

  const at = rail.scrollLeft / step;
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  rail.scrollTo({ left: (direction > 0 ? Math.floor(at + 0.01) + 1 : Math.ceil(at - 0.01) - 1) * step, behavior });
};

// A native scroll rail: swipe it, drag the trackpad, or use the arrows. Left alone, it drifts by itself.
// Each card crops its photo to one tall shape; hovering eases the crop back, and a click shows the whole photo.
const Projects = () => {
  const railRef = useRef<HTMLDivElement>(null);
  // Whether the rail still drifts by itself. The stop button ends that for good.
  const [auto, setAuto] = useState(true);
  // The running drift, if any (see settle).
  const drift = useRef<Animation | null>(null);
  // Photos further along the rail are fetched once it has come on screen: the drift brings them
  // into view without any scrolling, which is what lazy loading waits for.
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  // Which end the rail rests at, so the arrow that leads nowhere can dim.
  const [edge, setEdge] = useState<'start' | 'end' | ''>('start');
  // How the lightbox content arrives: 0 on opening (each piece rises in turn), 1 or -1 on a step
  // (everything comes in together from that side).
  const [dir, setDir] = useState(0);
  const project = viewable[current];
  const photos: ProjectImage[] = [
    { src: project.image, width: project.width, height: project.height },
    ...(project.gallery ?? []),
  ];

  // The drift: to the last card and back again, for as long as the rail sits across the middle
  // of the screen. The moment the visitor touches the section (a press, a sideways wheel, the
  // keyboard) the rail is an ordinary scroller again, exactly where it was; IDLE_MS after they
  // let go it drifts on from wherever they left it. Never with reduced motion, and not behind
  // the lightbox.
  useEffect(() => {
    const rail = railRef.current;
    const track = rail?.firstElementChild;
    const section = rail?.parentElement;

    if (!auto || open || !rail || !track || !section || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let seen = false;
    let pressed = false;
    let timer = 0;

    const start = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const step = cardStep(rail);

      // A keyboard visitor inside the section keeps the rail still for as long as they are there.
      if (drift.current || !seen || pressed || max <= 0 || !step || section.querySelector(':focus-visible')) {
        return;
      }

      drift.current = track.animate(
        { transform: ['translateX(0)', `translateX(${-max}px)`] },
        {
          duration: (max / step) * CARD_MS,
          iterations: Infinity,
          direction: 'alternate',
          // from where the rail is now, not from the first card
          iterationStart: rail.scrollLeft / max,
        },
      );
      rail.scrollLeft = 0;
      // Both arrows are live while it drifts: the rail's own scroll position says nothing then.
      setEdge('');
    };
    const wait = () => {
      clearTimeout(timer);
      timer = window.setTimeout(start, IDLE_MS);
    };
    const hold = () => {
      settle(rail, drift);
      wait();
    };

    const off = new AbortController();
    const on = <K extends keyof GlobalEventHandlersEventMap>(
      target: EventTarget,
      type: K,
      listener: (event: GlobalEventHandlersEventMap[K]) => void,
    ) => target.addEventListener(type, listener as EventListener, { signal: off.signal, passive: true });

    // A press anywhere in the section, the buttons above the rail included: no drift while it is down.
    on(section, 'pointerdown', () => {
      pressed = true;
      settle(rail, drift);
      clearTimeout(timer);
    });
    const release = () => {
      pressed = false;
      wait();
    };
    on(window, 'pointerup', release);
    on(window, 'pointercancel', release);
    // A sideways wheel moves the rail; an up-and-down one is only the page scrolling past.
    on(rail, 'wheel', ({ deltaX, deltaY }) => {
      if (Math.abs(deltaX) > Math.abs(deltaY)) hold();
    });
    // While the rail is still coasting after a swipe, it is not idle yet.
    on(rail, 'scroll', () => {
      if (!drift.current) wait();
    });
    // The browser scrolls a focused card into view; that needs the rail's real scroll position.
    on(section, 'focusin', hold);
    on(section, 'focusout', wait);
    // The drift's length is measured in pixels, so a new screen size starts it afresh.
    on(window, 'resize', () => {
      if (drift.current) {
        settle(rail, drift);
        start();
      }
    });

    const watcher = new IntersectionObserver(
      (entries) => {
        // The newest entry: a quick in-and-out arrives as several in one call, oldest first.
        seen = entries[entries.length - 1].isIntersecting;

        if (seen) {
          setNear(true);
          start();
        } else {
          settle(rail, drift);
          clearTimeout(timer);
        }
      },
      { rootMargin: '-30% 0px' },
    );
    watcher.observe(rail);

    return () => {
      off.abort();
      watcher.disconnect();
      clearTimeout(timer);
      settle(rail, drift);
    };
  }, [auto, open]);

  // Also for a click that arrives with no press before it (a screen reader's): settle first.
  const arrow = (direction: number) => {
    const rail = railRef.current;

    if (rail) {
      settle(rail, drift);
      scrollToCard(rail, direction);
    }
  };

  const view = (index: number) => {
    setCurrent(index);
    setDir(0);
    setOpen(true);
  };

  // Arrow keys and swipes come through here too (Overlay's onStep).
  const step = (direction: number) => {
    setDir(direction);
    setCurrent((index) => (index + direction + viewable.length) % viewable.length);
  };

  return (
    <section id="projects" className="py-16 sm:py-28 lg:py-36">
      <div className="wrap flex items-end justify-between gap-6 px-6 sm:px-10 lg:px-16 2xl:px-0">
        <Headline text="Some projects" className="display-xl" />
        {/* On a phone with reduced motion nothing in this row shows (projects.css hides the stop
            button), so the row goes too and its gap takes no room from the headline. */}
        <div data-reveal="rise" className="flex gap-3 max-sm:motion-reduce:hidden">
          {/* The rail moves by itself, so there is always a way to stop it, on a phone too (WCAG 2.2.2). */}
          <button
            type="button"
            aria-label="Stop projects moving"
            aria-disabled={!auto}
            onClick={() => setAuto(false)}
            className="icon-button rail-stop"
          >
            <Pause className="h-6 w-6" />
          </button>
          {/* Their own wrapper: .icon-button sets its own display, so "hidden" on an arrow would lose. */}
          <div className="hidden gap-3 sm:flex">
            <button
              type="button"
              aria-label="Previous projects"
              aria-disabled={edge === 'start'}
              onClick={() => arrow(-1)}
              className="icon-button"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Next projects"
              aria-disabled={edge === 'end'}
              onClick={() => arrow(1)}
              className="icon-button"
            >
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="project-rail mt-8 sm:mt-14"
        onScroll={(event) => {
          // While it drifts, the rail's own scroll position is parked at zero and means nothing.
          if (drift.current) {
            return;
          }

          // Only the two ends change anything; React skips the render while the value is the same.
          const rail = event.currentTarget;
          setEdge(
            rail.scrollLeft < 8 ? 'start' : rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8 ? 'end' : '',
          );
        }}
      >
        <ul className="project-track">
          {viewable.map((item, index) => (
            <li key={item.name} className="project-card">
              <button
                type="button"
                data-reveal="curtain"
                aria-label={`View ${item.name}, ${item.year}`}
                onClick={() => view(index)}
                className="project-frame"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="project-image"
                  style={{ objectPosition: item.focus }}
                  sizes="(max-width: 640px) 82vw, 30rem"
                  loading={near ? 'eager' : 'lazy'}
                />
              </button>
              <div data-reveal="rise">
                <ProjectCaption project={item} />
              </div>
            </li>
          ))}
          {awaitingPhoto.map((item) => (
            <li key={item.name} className="project-card">
              <div className="project-frame project-frame-empty">
                <ProjectCaption project={item} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Overlay open={open} onClose={() => setOpen(false)} label={`${project.name}, ${project.year}`} onStep={step}>
        {/* Fixed at the top and outside the content that swaps, so the arrows never remount and
            never move from under the finger. */}
        <div className="overlay-steps">
          <button type="button" aria-label="Previous project" onClick={() => step(-1)} className="icon-button">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <button type="button" aria-label="Next project" onClick={() => step(1)} className="icon-button">
            <ArrowRight className="h-6 w-6" />
          </button>
          <p className="muted text-sm tabular-nums">
            {String(current + 1).padStart(2, '0')} / {String(viewable.length).padStart(2, '0')}
          </p>
        </div>

        {/* Keyed by project, so every piece arrives afresh (.swap-in) each time the project changes. */}
        <div
          key={current}
          style={{ '--dir': dir } as CSSProperties}
          className="mx-auto flex min-h-full w-full max-w-[1500px] flex-col justify-center gap-8 lg:flex-row lg:items-center lg:gap-14"
        >
          <div className="swap-in flex min-w-0 flex-col items-center gap-4 lg:flex-1">
            {photos.map((photo, index) => (
              // The frame holds the photo's place, and shows it, before the file arrives, so
              // nothing under it jumps. The photo fades in once loaded (data-loaded, set off by Motion).
              <div
                key={photo.src}
                className="overlay-frame"
                style={{ '--ratio': photo.width / photo.height, '--w': photo.width } as CSSProperties}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt ?? `${project.name}, ${project.year}`}
                  width={photo.width}
                  height={photo.height}
                  sizes={lightboxSizes}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  data-loaded="no"
                  className="overlay-photo"
                />
              </div>
            ))}
          </div>

          <div className="shrink-0 lg:w-[21rem]">
            <p className="swap-in muted tabular-nums" style={{ '--i': 1 } as CSSProperties}>
              {project.year}
            </p>
            <h3 className="swap-in display display-lg mt-2" style={{ '--i': 2 } as CSSProperties}>
              {project.name}
            </h3>
            <p className="swap-in muted mt-3 text-lg" style={{ '--i': 3 } as CSSProperties}>
              {project.role}
            </p>
            {project.description && (
              <p className="swap-in mt-6 text-lg leading-relaxed" style={{ '--i': 4 } as CSSProperties}>
                {project.description}
              </p>
            )}
          </div>
        </div>

        {/* The two neighbours, fetched unseen, so a step shows its photo at once. */}
        {[-1, 1].map((offset) => {
          const neighbour = viewable[(current + offset + viewable.length) % viewable.length];

          return (
            <Image
              key={neighbour.image}
              hidden
              alt=""
              loading="eager"
              src={neighbour.image}
              width={neighbour.width}
              height={neighbour.height}
              sizes={lightboxSizes}
            />
          );
        })}
      </Overlay>
    </section>
  );
};

const ProjectCaption = ({ project }: { project: Project }) => (
  <>
    <p className="muted mt-4 text-sm tabular-nums">{project.year}</p>
    <h3 className="display display-md mt-1">{project.name}</h3>
    <p className="muted mt-1.5">{project.role}</p>
  </>
);

export default Projects;
