'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { type Project, projects } from '@/lib/content';
import Overlay from './Overlay';

type ViewableProject = Project & { image: string; width: number; height: number };

// Projects with a photo open in the overlay; the rest are listed after them until their photo arrives.
const viewable = projects.filter((project): project is ViewableProject =>
  Boolean(project.image && project.width && project.height),
);
const awaitingPhoto = projects.filter((project) => !viewable.includes(project as ViewableProject));

// A native scroll-snap rail: swipe it, drag the trackpad, or use the arrows.
// Each card crops its photo to one tall shape; hovering eases the crop back, and a click shows the whole photo.
const Projects = () => {
  const railRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const project = viewable[current];

  const scrollByCard = (direction: number) => {
    const rail = railRef.current;
    const card = rail?.querySelector('li');

    if (!rail || !card) {
      return;
    }

    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    rail.scrollBy({ left: direction * (card.clientWidth + gap), behavior: 'smooth' });
  };

  const view = (index: number) => {
    setCurrent(index);
    setOpen(true);
  };

  const step = (direction: number) => setCurrent((index) => (index + direction + viewable.length) % viewable.length);

  return (
    <section id="projects" className="py-16 sm:py-28 lg:py-36">
      <div className="wrap flex items-end justify-between gap-6 px-6 sm:px-10 lg:px-16 2xl:px-0">
        <h2 className="display display-xl">Some projects</h2>
        <div className="hidden gap-3 sm:flex">
          <button type="button" aria-label="Previous projects" onClick={() => scrollByCard(-1)} className="icon-button">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <button type="button" aria-label="Next projects" onClick={() => scrollByCard(1)} className="icon-button">
            <ArrowRight className="h-6 w-6" />
          </button>
        </div>
      </div>

      <ul ref={railRef} className="project-rail mt-8 sm:mt-14">
        {viewable.map((item, index) => (
          <li key={item.name} className="project-card">
            <button
              type="button"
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
            <ProjectCaption project={item} />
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
        <div className="mx-auto flex min-h-full w-full max-w-[1500px] flex-col justify-center gap-8 lg:flex-row lg:items-center lg:gap-14">
          <div className="flex min-w-0 flex-col items-center gap-4 lg:flex-1">
            <Image
              key={project.image}
              src={project.image}
              alt={`${project.name}, ${project.year}`}
              width={project.width}
              height={project.height}
              unoptimized
              loading="eager"
              className="overlay-photo"
            />
            {project.gallery?.map((extra) => (
              <Image
                key={extra.src}
                src={extra.src}
                alt={extra.alt ?? `${project.name}, ${project.year}`}
                width={extra.width}
                height={extra.height}
                unoptimized
                className="overlay-photo"
              />
            ))}
          </div>

          <div className="shrink-0 lg:w-[21rem]">
            <p className="muted tabular-nums">{project.year}</p>
            <h3 className="display display-lg mt-2">{project.name}</h3>
            <p className="muted mt-3 text-lg">{project.role}</p>
            {project.description && <p className="mt-6 text-lg leading-relaxed">{project.description}</p>}

            <div className="mt-8 flex items-center gap-3">
              <button type="button" aria-label="Previous project" onClick={() => step(-1)} className="icon-button">
                <ArrowLeft className="h-6 w-6" />
              </button>
              <button type="button" aria-label="Next project" onClick={() => step(1)} className="icon-button">
                <ArrowRight className="h-6 w-6" />
              </button>
              <p className="muted ml-3 text-sm tabular-nums">
                {String(current + 1).padStart(2, '0')} / {String(viewable.length).padStart(2, '0')}
              </p>
            </div>
          </div>
        </div>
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
