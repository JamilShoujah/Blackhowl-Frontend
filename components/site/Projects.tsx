'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { type Project, type ProjectImage, projects } from '@/lib/content';
import Headline from './Headline';
import Overlay from './Overlay';
import { mod, railCopies, startRail } from './rail';

type ViewableProject = Project & { image: string; width: number; height: number };

const hasPhoto = (project: Project): project is ViewableProject =>
  Boolean(project.image && project.width && project.height);

// Projects with a photo open in the overlay; the rest are listed after them until their photo arrives.
const viewable = projects.filter(hasPhoto);
const all = [...viewable, ...projects.filter((project) => !hasPhoto(project))];

const pad = (count: number) => String(count).padStart(2, '0');

// How a project is named aloud: with its year, once it has one.
const titleOf = ({ name, year }: Project) => (year ? `${name}, ${year}` : name);

// A card crops its photo to a tall 4:5 frame, filled by the photo's height. So a wide photo is
// drawn this many times wider than the card, and is fetched that much larger (sizes, below):
// asked for at the card's own width it would be stretched soft.
const spill = ({ width, height }: { width: number; height: number }) => Math.max(1, (1.25 * width) / height);

// How wide a lightbox photo is on screen, so the browser asks for an optimised file of that
// size (the originals run to 3 MB and 4000px). On a phone a project's own photo deliberately
// asks for what its card asks for (82vw times its spill), so the tapped photo resolves to the
// same file the rail already loaded and opens from cache.
const lightboxSizes = (wider = 1) => `(min-width: 1024px) 70vw, (min-width: 640px) 100vw, ${Math.floor(82 * wider)}vw`;

// The plain rail only (reduced motion): an arrow moves it to the next card's edge, in one cut,
// and from either end it goes round to the other.
const scrollToCard = (rail: HTMLElement, direction: number) => {
  const [first, second] = rail.querySelectorAll('li');
  const step = second ? second.offsetLeft - first.offsetLeft : 0;

  if (!step) {
    return;
  }

  const max = rail.scrollWidth - rail.clientWidth;
  const at = rail.scrollLeft / step;
  let left = (direction > 0 ? Math.floor(at + 0.01) + 1 : Math.ceil(at - 0.01) - 1) * step;

  if (direction > 0 && rail.scrollLeft > max - 1) {
    left = 0;
  } else if (direction < 0 && rail.scrollLeft < 1) {
    left = max;
  }

  rail.scrollTo({ left, behavior: 'auto' });
};

// An endless carousel. The card in the middle of the screen is lit and the others stand in the
// dark; left alone the row drifts, slowly and without a break, and a finger, the wheel, the
// arrows or the keyboard move it. All of that is the engine in rail.ts, which owns the row's
// one offset: while it runs, the rail does not scroll. With reduced motion, or with no script,
// none of it runs and the rail is a plain sideways scroller with every card lit.
// Each card crops its photo to one tall shape, and a click shows the whole photo.
const Projects = () => {
  const railRef = useRef<HTMLDivElement>(null);
  // The running carousel, while there is one.
  const engine = useRef<ReturnType<typeof startRail> | null>(null);
  // Where the carousel had got to, kept for it while it restarts (see startRail).
  const memory = useRef({ at: 0, house: 0 });
  // How many copies of the set stand before it and after it, so the row never shows an end.
  // 0 means no carousel: the server's page, and reduced motion.
  const [copies, setCopies] = useState(0);
  const [stopped, setStopped] = useState(false);
  // Photos further along the rail are fetched once it has come on screen: the carousel brings
  // them into view without any scrolling, which is what lazy loading waits for.
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  // How the lightbox content arrives: 0 on opening (each piece rises in turn), 1 or -1 on a step
  // (everything comes in together from that side).
  const [dir, setDir] = useState(0);
  const project = viewable[current];
  const photos: ProjectImage[] = [
    { src: project.image, width: project.width, height: project.height },
    ...(project.gallery ?? []),
  ];

  // Whether there is a carousel, and how many copies it needs at this screen size. A layout
  // effect, so the carousel has taken over before the first paint after the page comes alive.
  useLayoutEffect(() => {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const decide = () => setCopies(still.matches ? 0 : railCopies(rail));
    decide();
    still.addEventListener('change', decide);

    return () => still.removeEventListener('change', decide);
  }, []);

  // The carousel itself. It starts again whenever the number of copies changes, because the
  // cards it works on are rendered again.
  useLayoutEffect(() => {
    const section = railRef.current?.parentElement;

    if (!copies || !section) {
      return;
    }

    const rail = startRail(section, memory.current, { seen: () => setNear(true), copies: setCopies });
    engine.current = rail;

    return () => {
      rail.destroy();
      engine.current = null;
    };
  }, [copies]);

  // The carousel holds still while it is stopped and behind the lightbox. Told again after a
  // restart (copies), which begins with neither.
  useEffect(() => {
    engine.current?.set({ stopped, open });
  }, [stopped, open, copies]);

  const arrow = (direction: 1 | -1) => {
    if (engine.current) {
      engine.current.arrow(direction);
    } else if (railRef.current) {
      scrollToCard(railRef.current, direction);
    }
  };

  const view = (index: number) => {
    setCurrent(index);
    setDir(0);
    setOpen(true);
    // The opened card comes into the spot, behind the layer as it fades in.
    engine.current?.show(index);
  };

  // Arrow keys and swipes come through here too (Overlay's onStep).
  const step = (direction: number) => {
    const next = mod(current + direction, viewable.length);

    setDir(direction);
    setCurrent(next);
    // The rail follows in one cut, unseen under the layer: closing shows the card just looked at.
    engine.current?.show(next, true);
  };

  const close = () => {
    setOpen(false);

    // The browser has just handed focus back to the card that was opened. If that card shows its
    // ring (the keyboard is in use) and the visitor stepped on to another project, focus goes on
    // to that one: the carousel has followed the lightbox there, and the ring would otherwise be
    // left on a card that may be off screen. The carousel stays put for both moves of focus
    // (focusin in rail.ts). The plain rail has not moved, so there focus stays put.
    if (engine.current && document.activeElement?.matches('.project-frame:focus-visible')) {
      railRef.current
        ?.querySelectorAll<HTMLElement>('li:not([inert]) > button')
        [current]?.focus({ preventScroll: true });
    }
  };

  return (
    <section
      id="projects"
      data-rail={copies ? 'live' : undefined}
      data-arrived={near ? '' : undefined}
      className="py-16 sm:py-28 lg:py-36"
    >
      <div className="wrap flex items-end justify-between gap-6 px-6 sm:px-10 lg:px-16 2xl:px-0">
        <Headline text="Our projects" className="display-xl" />
        {/* On a phone with reduced motion nothing in this row shows (projects.css hides the stop
            button), so the row goes too and its gap takes no room from the headline. */}
        <div data-reveal="rise" className="rail-controls flex gap-3 max-sm:motion-reduce:hidden">
          {/* The rail moves by itself, so there is always a way to stop it, on a phone too
              (WCAG 2.2.2). The same button starts it again. */}
          <button
            type="button"
            aria-label="Stop projects moving"
            aria-pressed={stopped}
            onClick={() => setStopped(!stopped)}
            className="icon-button rail-stop"
          >
            {stopped ? <Play className="h-6 w-6" /> : <Pause className="h-6 w-6" />}
          </button>
          {/* Their own wrapper: .icon-button sets its own display, so "hidden" on an arrow would lose. */}
          <div className="hidden gap-3 sm:flex">
            <button type="button" aria-label="Previous projects" onClick={() => arrow(-1)} className="icon-button">
              <ArrowLeft className="h-6 w-6" />
            </button>
            <button type="button" aria-label="Next projects" onClick={() => arrow(1)} className="icon-button">
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
      {/* Without a script nothing in that row can do anything. */}
      <noscript>
        <style>{'#projects .rail-controls{display:none}'}</style>
      </noscript>

      {/* The plain rail only: a card the keyboard reaches is brought clear of the screen's edge.
          Not for the mouse, whose press also gives a card focus: the rail would move from under
          the pointer and the click would be lost. Nor while the lightbox closes: it hands focus
          back to its card (still open at that moment), and the page stays where it was. */}
      <div
        ref={railRef}
        className="project-rail mt-8 sm:mt-14"
        onFocus={({ target }) => {
          if (!engine.current && !open && target.matches('.project-frame:focus-visible')) {
            target.scrollIntoView({ inline: 'nearest', block: 'nearest' });
          }
        }}
      >
        <ul className="project-track">
          {/* The copies: the end of the set before its start, and its start after its end. They
              exist only while the carousel runs. */}
          {Array.from({ length: copies }, (_, slot) => (
            <ProjectCard key={`before ${slot}`} project={all[mod(slot - copies, all.length)]} eager={near} copy />
          ))}
          {all.map((item, index) => (
            <ProjectCard key={item.name} project={item} eager={near} onView={() => view(index)} />
          ))}
          {Array.from({ length: copies }, (_, slot) => (
            <ProjectCard key={`after ${slot}`} project={all[slot % all.length]} eager={near} copy />
          ))}
        </ul>
      </div>

      {/* Which card is in the spot. The carousel writes the first number (rail.ts). */}
      {copies > 0 && (
        <p aria-hidden="true" className="project-count muted text-sm tabular-nums">
          <span className="text-bone">01</span>
          {` / ${pad(all.length)}`}
        </p>
      )}

      <Overlay open={open} onClose={close} label={titleOf(project)} onStep={step}>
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
            {pad(current + 1)} / {pad(viewable.length)}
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
                  alt={photo.alt ?? titleOf(project)}
                  width={photo.width}
                  height={photo.height}
                  sizes={lightboxSizes(index ? 1 : spill(photo))}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  data-loaded="no"
                  className="overlay-photo"
                />
              </div>
            ))}
          </div>

          <div className="overlay-text shrink-0 lg:w-[21rem]">
            {project.year && (
              <p className="swap-in muted tabular-nums" style={{ '--i': 1 } as CSSProperties}>
                {project.year}
              </p>
            )}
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
              sizes={lightboxSizes(spill(neighbour))}
            />
          );
        })}
      </Overlay>
    </section>
  );
};

// One card. A copy is the same card, out of reach of the keyboard, the pointer and screen readers,
// and without the reveal the real one gets from Motion.
const ProjectCard = ({
  project,
  eager,
  copy = false,
  onView,
}: {
  project: Project;
  eager: boolean;
  copy?: boolean;
  onView?: () => void;
}) => (
  <li className="project-card" aria-hidden={copy || undefined} inert={copy}>
    {hasPhoto(project) ? (
      <>
        <button
          type="button"
          data-reveal={copy ? undefined : 'curtain'}
          aria-label={`View ${titleOf(project)}`}
          onClick={onView}
          className="project-frame"
        >
          {/* The first child: the curtain's own rule for the photo is "> img" (base.css). */}
          <Image
            src={project.image}
            alt=""
            fill
            draggable={false}
            className="project-image"
            style={{ objectPosition: project.focus }}
            sizes={`(max-width: 640px) ${Math.floor(82 * spill(project))}vw, ${Math.floor(30 * spill(project))}rem`}
            loading={eager ? 'eager' : 'lazy'}
          />
          <span aria-hidden="true" className="project-shade" />
        </button>
        <div data-reveal={copy ? undefined : 'rise'}>
          <ProjectCaption project={project} />
        </div>
      </>
    ) : (
      // Its photo has not arrived yet: the same card set in type alone, and it opens nothing.
      <div className="project-frame project-frame-empty">
        <span aria-hidden="true" className="project-shade" />
        <div>
          <ProjectCaption project={project} />
        </div>
      </div>
    )}
  </li>
);

const ProjectCaption = ({ project }: { project: Project }) => (
  <>
    <h3 className="project-name display display-md mt-4 text-balance">{project.name}</h3>
    <p className="project-meta muted mt-1.5 flex flex-wrap items-baseline gap-x-3">
      {project.year && <span className="text-sm tabular-nums">{project.year}</span>}
      <span>{project.role}</span>
    </p>
  </>
);

export default Projects;
