import Image from 'next/image';
import { type CSSProperties } from 'react';
import { contactSectionHref } from '@/lib/content';

// Order in which the pieces arrive during the load intro (see "Load intro" in app/globals.css).
const step = (index: number) => ({ '--i': index }) as CSSProperties;

// White stage light through haze, out of focus: broad pale beams falling from the rig, a
// blue-grey fog, and a few blurred lights at stage level. Almost no colour. It sits behind the
// moon while the page opens and fades away as the real stage photo arrives.
const WHITE = '#eef0f6';
const COOL = '#b9c3e2';
const WARM = '#d9d2c4';

const beams = [
  { x: '26%', colour: WHITE, from: '30deg', to: '16deg', seconds: 11 },
  { x: '52%', colour: WHITE, from: '20deg', to: '32deg', seconds: 9 },
  { x: '78%', colour: COOL, from: '34deg', to: '22deg', seconds: 13 },
  { x: '96%', colour: WHITE, from: '18deg', to: '28deg', seconds: 10 },
];

// A few lights at stage level, far out of focus. Sizes are in vmin.
const discs = [
  { x: '10%', y: '74%', size: 16, colour: COOL, blur: 16, glow: 0.2, seconds: 10, dx: '2vmin', dy: '-2vmin' },
  { x: '24%', y: '86%', size: 9, colour: WARM, blur: 9, glow: 0.26, seconds: 8, dx: '-1vmin', dy: '-1vmin' },
  { x: '40%', y: '78%', size: 12, colour: WHITE, blur: 12, glow: 0.18, seconds: 11, dx: '1.5vmin', dy: '-2vmin' },
  { x: '57%', y: '88%', size: 8, colour: WARM, blur: 8, glow: 0.24, seconds: 9, dx: '-1.5vmin', dy: '-1vmin' },
  { x: '69%', y: '76%', size: 14, colour: COOL, blur: 14, glow: 0.2, seconds: 12, dx: '-2vmin', dy: '-2vmin' },
  { x: '83%', y: '84%', size: 10, colour: WHITE, blur: 10, glow: 0.22, seconds: 9.5, dx: '1vmin', dy: '-1.5vmin' },
  { x: '94%', y: '70%', size: 7, colour: WARM, blur: 8, glow: 0.2, seconds: 8.5, dx: '-1vmin', dy: '1vmin' },
];

// The photo covers the screen, so on a tall screen it is drawn 1.5x as wide as the screen is
// high (it is a 3:2 photo). Telling the browser that stops phones downloading a small copy and
// stretching it.
const heroSizes = '(max-aspect-ratio: 3/2) 150vh, 100vw';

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
      sizes={heroSizes}
    />
    <Image
      src="/media/blackhowl/hero-backstage.jpg"
      alt=""
      fill
      priority
      className="hero-photo hero-lights object-cover object-[52%_center]"
      sizes={heroSizes}
    />
    <div className="hero-tint absolute inset-0" />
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
