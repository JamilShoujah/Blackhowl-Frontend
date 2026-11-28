'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type CSSProperties, useRef, useState } from 'react';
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

// A native scroll-snap rail: swipe it, drag the trackpad, or use the arrows.
// Each card crops its photo to one tall shape; hovering eases the crop back, and a click shows the whole photo.
const Projects = () => {
  const railRef = useRef<HTMLUListElement>(null);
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

  const scrollByCard = (direction: number) => {
    const rail = railRef.current;
    const card = rail?.querySelector('li');

    if (!rail || !card) {
      return;
    }

    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    rail.scrollBy({ left: direction * (card.clientWidth + gap), behavior });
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
        <div data-reveal="rise" className="hidden gap-3 sm:flex">
          <button
            type="button"
            aria-label="Previous projects"
            aria-disabled={edge === 'start'}
            onClick={() => scrollByCard(-1)}
            className="icon-button"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Next projects"
            aria-disabled={edge === 'end'}
            onClick={() => scrollByCard(1)}
            className="icon-button"
          >
            <ArrowRight className="h-6 w-6" />
          </button>
        </div>
      </div>

      <ul
        ref={railRef}
        className="project-rail mt-8 sm:mt-14"
        onScroll={(event) => {
          // Only the two ends change anything; React skips the render while the value is the same.
          const rail = event.currentTarget;
          setEdge(
            rail.scrollLeft < 8 ? 'start' : rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8 ? 'end' : '',
          );
        }}
      >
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
