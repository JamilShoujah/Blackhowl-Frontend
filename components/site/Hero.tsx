import Image from 'next/image';
import { type CSSProperties } from 'react';
import { contactSectionHref } from '@/lib/content';

// Order in which the pieces arrive during the load intro (see "Load intro" in app/globals.css).
const step = (index: number) => ({ '--i': index }) as CSSProperties;

// A backstage photo fills the screen under the headline. On load the logo opens as a moon in
// the middle of the screen, then leaves for the header while these pieces arrive in turn.
const Hero = () => (
  <section id="top" className="hero relative flex flex-col overflow-hidden px-6 pb-10 pt-28 sm:px-10 sm:pb-14 lg:px-16">
    <Image
      src="/media/blackhowl/hero-backstage.jpg"
      alt="Black Howl backstage crew member watching a live show"
      fill
      priority
      className="hero-photo object-cover object-[52%_center]"
      sizes="100vw"
    />
    <div className="hero-scrim absolute inset-0" />

    <div className="relative z-10 mt-auto">
      <h1 className="display">
        <span className="intro-item display-md block text-bone/80" style={step(0)}>
          Welcome to
        </span>
        <span className="intro-item display-hero mt-1 block sm:mt-3" style={step(1)}>
          Black Howl
        </span>
      </h1>

      <div className="mt-8 flex flex-col gap-7 sm:mt-10 md:flex-row md:items-end md:justify-between">
        <div className="intro-item max-w-[34rem]" style={step(2)}>
          <p className="lede">
            The creative team behind unforgettable live events and the moments that make them memorable.
          </p>
          <p className="muted mt-3">Live events / creative production / touring</p>
        </div>
        <a
          href={contactSectionHref}
          className="intro-item button w-full sm:w-auto sm:self-start md:self-auto"
          style={step(3)}
        >
          Get in touch
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
