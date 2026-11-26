'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { testimonials } from '@/lib/content';
import Overlay from './Overlay';

// One statement at a time, in a block of fixed height so moving between a short one and a long
// one never shifts the page. Long statements show their opening lines, cut by the browser rather
// than by editing the text, and open in full in the overlay. Nothing advances on its own.
const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const [clipped, setClipped] = useState(false);
  const [reading, setReading] = useState(false);
  const excerptRef = useRef<HTMLQuoteElement>(null);
  const testimonial = testimonials[index];

  const shift = (direction: number) =>
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  const position = `${String(index + 1).padStart(2, '0')} / ${String(testimonials.length).padStart(2, '0')}`;

  useEffect(() => {
    const excerpt = excerptRef.current;

    if (!excerpt) {
      return;
    }

    // Offer the full text only when the excerpt is actually cut at this screen size.
    const observer = new ResizeObserver(() => setClipped(excerpt.scrollHeight > excerpt.clientHeight + 1));
    observer.observe(excerpt);

    return () => observer.disconnect();
  }, [index]);

  return (
    <section className="section">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col lg:col-span-4">
          <h2 className="display display-lg">What our clients say</h2>

          <div className="mt-6 hidden items-center gap-3 lg:mt-auto lg:flex">
            <TestimonialNav shift={shift} position={position} />
          </div>
        </div>

        <div className="lg:col-span-8">
          <figure aria-live="polite">
            <blockquote ref={excerptRef} className="testimonial-excerpt">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-4 h-11">
              {clipped && (
                <button type="button" onClick={() => setReading(true)} className="text-link py-2.5">
                  Read full testimonial
                </button>
              )}
            </div>

            <figcaption className="rule mt-4 min-h-[6.5rem] pt-5 sm:min-h-[5.5rem]">
              <p className="display display-md">{testimonial.name}</p>
              <p className="muted mt-1.5">{testimonial.attribution}</p>
            </figcaption>
          </figure>

          <div className="mt-6 flex items-center gap-3 lg:hidden">
            <TestimonialNav shift={shift} position={position} />
          </div>
        </div>
      </div>

      <Overlay open={reading} onClose={() => setReading(false)} label={`Testimonial from ${testimonial.name}`}>
        <figure className="mx-auto flex min-h-full w-full max-w-[44rem] flex-col justify-center">
          <blockquote className="text-[clamp(1.1rem,1.5vw,1.35rem)] leading-[1.7]">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
          <figcaption className="rule mt-8 pt-5">
            <p className="display display-md">{testimonial.name}</p>
            <p className="muted mt-1.5">{testimonial.attribution}</p>
          </figcaption>
        </figure>
      </Overlay>
    </section>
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
