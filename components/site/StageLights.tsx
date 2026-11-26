import { type CSSProperties } from 'react';

// White stage light through haze, out of focus: broad pale beams falling from the rig, a
// blue-grey fog, and a few blurred lights at stage level. Almost no colour. Used behind the moon
// while the page opens, and again behind the footer.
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

const StageLights = () => (
  <>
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
  </>
);

export default StageLights;
