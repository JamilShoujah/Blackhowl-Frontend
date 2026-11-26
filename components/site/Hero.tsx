import Image from 'next/image';
import { type CSSProperties } from 'react';
import { contactSectionHref } from '@/lib/content';

// Order in which the pieces arrive during the load intro (see "Load intro" in app/globals.css).
const step = (index: number) => ({ '--i': index }) as CSSProperties;

// Stage light seen out of focus, the way a camera at the back of the room sees it: a few very
// soft beams through haze and a field of blurred discs of light, drifting slowly behind the
// moon while the page opens. It fades away as the real stage photo arrives.
const AMBER = '#ffb168';
const WARM = '#fff1dc';
const BLUE = '#6fb4ff';
const ROSE = '#e86aa6';

const beams = [
  { x: '14%', colour: AMBER, from: '-4deg', to: '18deg', seconds: 8 },
  { x: '50%', colour: WARM, from: '-9deg', to: '9deg', seconds: 10 },
  { x: '86%', colour: BLUE, from: '6deg', to: '-18deg', seconds: 9 },
];

// Bigger discs are further out of focus: softer and dimmer. Sizes are in vmin.
const discs = [
  { x: '8%', y: '70%', size: 20, colour: AMBER, blur: 14, glow: 0.34, seconds: 9, dx: '2vmin', dy: '-3vmin' },
  { x: '19%', y: '86%', size: 11, colour: WARM, blur: 6, glow: 0.5, seconds: 7, dx: '-1vmin', dy: '-2vmin' },
  { x: '27%', y: '58%', size: 7, colour: AMBER, blur: 3, glow: 0.55, seconds: 6, dx: '1.5vmin', dy: '1vmin' },
  { x: '36%', y: '80%', size: 15, colour: ROSE, blur: 10, glow: 0.3, seconds: 10, dx: '2vmin', dy: '-2vmin' },
  { x: '44%', y: '92%', size: 9, colour: WARM, blur: 5, glow: 0.45, seconds: 8, dx: '-2vmin', dy: '-1vmin' },
  { x: '56%', y: '74%', size: 6, colour: BLUE, blur: 3, glow: 0.5, seconds: 6.5, dx: '1vmin', dy: '-1.5vmin' },
  { x: '63%', y: '88%', size: 17, colour: BLUE, blur: 12, glow: 0.3, seconds: 11, dx: '-2vmin', dy: '-3vmin' },
  { x: '73%', y: '62%', size: 8, colour: WARM, blur: 4, glow: 0.5, seconds: 7.5, dx: '2vmin', dy: '1vmin' },
  { x: '82%', y: '82%', size: 12, colour: AMBER, blur: 7, glow: 0.42, seconds: 8.5, dx: '-1.5vmin', dy: '-2vmin' },
  { x: '93%', y: '68%', size: 22, colour: BLUE, blur: 16, glow: 0.28, seconds: 12, dx: '-3vmin', dy: '-2vmin' },
  { x: '14%', y: '40%', size: 5, colour: WARM, blur: 3, glow: 0.38, seconds: 7, dx: '1vmin', dy: '1.5vmin' },
  { x: '88%', y: '36%', size: 6, colour: AMBER, blur: 3, glow: 0.36, seconds: 9, dx: '-1vmin', dy: '1vmin' },
  { x: '68%', y: '24%', size: 4, colour: WARM, blur: 2, glow: 0.3, seconds: 8, dx: '1vmin', dy: '-1vmin' },
  { x: '31%', y: '20%', size: 4.5, colour: BLUE, blur: 2, glow: 0.28, seconds: 10, dx: '-1vmin', dy: '1vmin' },
];

const FestivalLights = () => (
  <div aria-hidden="true" className="festival-lights">
    <span className="stage-haze" />
    {beams.map(({ x, colour, from, to, seconds }) => (
      <span
        key={x}
        className="soft-beam"
        style={{ '--x': x, '--beam': colour, '--from': from, '--to': to, '--sway': `${seconds}s` } as CSSProperties}
      />
    ))}
    {discs.map(({ x, y, size, colour, blur, glow, seconds, dx, dy }) => (
      <span
        key={`${x}-${y}`}
        className="bokeh"
        style={
          {
            '--x': x,
            '--y': y,
            '--size': `${size}vmin`,
            '--light': colour,
            '--blur': `${blur}px`,
            '--glow': glow,
            '--drift': `${seconds}s`,
            '--dx': dx,
            '--dy': dy,
          } as CSSProperties
        }
      />
    ))}
  </div>
);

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
    <FestivalLights />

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
