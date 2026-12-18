'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type CSSProperties, useLayoutEffect, useRef, useState } from 'react';
import { type Testimonial, testimonials } from '@/lib/content';
import Headline from './Headline';
import Overlay from './Overlay';

// One statement at a time, in a block of fixed height so moving between a short one and a long
// one never shifts the page. Long statements show their opening lines, cut by the browser rather
// than by editing the text, and open in full in the overlay. Nothing advances on its own.
// A new statement slides in from the side of the arrow that was pressed (.swap-in, in
// app/motion/base.css); the quote itself is never split or wrapped for it.
const Testimonials = () => {
  const [index, setIndex] = useState(0);
  // The arrow pressed last: -1 or 1, and 0 until one is. The new statement arrives from that side.
  const [dir, setDir] = useState(0);
  const [clipped, setClipped] = useState(false);
  const [reading, setReading] = useState(false);
  const excerptRef = useRef<HTMLQuoteElement>(null);
  const testimonial = testimonials[index];

  const shift = (direction: number) => {
    setDir(direction);
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };
  const position = `${String(index + 1).padStart(2, '0')} / ${String(testimonials.length).padStart(2, '0')}`;

  // A layout effect that measures straight away, so the answer is in before the new statement
  // is painted. A frame later and the link would show the last statement's answer, then flip.
  useLayoutEffect(() => {
    const excerpt = excerptRef.current;

    if (!excerpt) {
      return;
    }

    // Offer the full text only when the excerpt is actually cut at this screen size.
    const measure = () => setClipped(excerpt.scrollHeight > excerpt.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(excerpt);

    return () => observer.disconnect();
  }, [index]);

  return (
    <section id="clients" className="section">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col lg:col-span-4">
          <Headline text="Our clients" className="display-lg" />

          <div data-reveal="rise" className="mt-6 hidden items-center gap-3 lg:mt-auto lg:flex">
            <TestimonialNav shift={shift} position={position} />
          </div>
        </div>

        <div className="lg:col-span-8">
          {/* The figure stays; the three keyed pieces inside it are swapped. Keyed one by one, so the
              hairline and the fixed heights between them never move. --dir is the side they come from. */}
          <figure aria-live="polite" data-reveal="rise" style={{ '--dir': dir } as CSSProperties}>
            <blockquote key={index} ref={excerptRef} className="testimonial-excerpt swap-in">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-4 h-11">
              {clipped && (
                <div key={index} className="swap-in" style={{ '--i': 1 } as CSSProperties}>
                  <button type="button" onClick={() => setReading(true)} className="text-link py-2.5">
                    Read full testimonial
                  </button>
                </div>
              )}
            </div>

            {/* Tall enough for the longest name and line under it, so nothing below moves from one
                statement to the next: under 350px wide one of them takes a third line. */}
            <figcaption className="rule mt-4 min-h-[6.5rem] pt-5 max-[350px]:min-h-[7.75rem] sm:min-h-[5.5rem]">
              <div key={index} className="swap-in" style={{ '--i': 2 } as CSSProperties}>
                <p className="display display-md">
                  <TestimonialName testimonial={testimonial} />
                </p>
                <p className="muted mt-1.5">
                  <Attribution testimonial={testimonial} />
                </p>
              </div>
            </figcaption>
          </figure>

          <div data-reveal="rise" className="mt-6 flex items-center gap-3 lg:hidden">
            <TestimonialNav shift={shift} position={position} />
          </div>
        </div>
      </div>

      <Overlay open={reading} onClose={() => setReading(false)} label={`Testimonial from ${testimonial.name}`}>
        {/* Out here no --dir applies, so the statement rises first and the name after it. */}
        <figure className="mx-auto flex min-h-full w-full max-w-[44rem] flex-col justify-center">
          <blockquote className="swap-in text-[clamp(1.1rem,1.5vw,1.35rem)] leading-[1.7]">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
          <figcaption className="swap-in rule mt-8 pt-5" style={{ '--i': 1 } as CSSProperties}>
            <p className="display display-md">
              <TestimonialName testimonial={testimonial} />
            </p>
            <p className="muted mt-1.5">
              <Attribution testimonial={testimonial} />
            </p>
          </figcaption>
        </figure>
      </Overlay>
    </section>
  );
};

// The name links to the person's own page when there is one (url in lib/content.ts).
const TestimonialName = ({ testimonial: { name, url } }: { testimonial: Testimonial }) =>
  url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-link">
      {name}
    </a>
  ) : (
    name
  );

// The line under the name, with each name listed in links (lib/content.ts) linking to its own
// page. Splitting on one capturing group keeps the names in the list, at the odd places.
const Attribution = ({ testimonial: { attribution, links = {} } }: { testimonial: Testimonial }) => {
  const names = Object.keys(links).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

  if (!names.length) return attribution;

  return attribution.split(new RegExp(`(${names.join('|')})`)).map((part, index) =>
    index % 2 ? (
      <a key={part} href={links[part]} target="_blank" rel="noopener noreferrer" className="text-link">
        {part}
      </a>
    ) : (
      part
    ),
  );
};

const TestimonialNav = ({ shift, position }: { shift: (direction: number) => void; position: string }) => (
  <>
    <button type="button" aria-label="Previous testimonial" onClick={() => shift(-1)} className="icon-button">
      <ArrowLeft className="h-6 w-6" />
    </button>
    <button type="button" aria-label="Next testimonial" onClick={() => shift(1)} className="icon-button">
      <ArrowRight className="h-6 w-6" />
    </button>
    <p className="muted ml-3 text-sm tabular-nums">{position}</p>
  </>
);

export default Testimonials;
