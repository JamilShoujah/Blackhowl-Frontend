import { type CSSProperties } from 'react';
import { contactEmail, contactHref, contactPhone, socialLinks } from '@/lib/content';
import CopyButton from './CopyButton';

// The page ends in a dark room: a few slow lasers in deep red and cold blue over a dull red floor.
const washes = [
  { x: '22%', colour: '#c8102e', from: '-8deg', to: '14deg', seconds: 14 },
  { x: '78%', colour: '#7a0f2a', from: '10deg', to: '-12deg', seconds: 17 },
];

const lasers = [
  { x: '14%', colour: '#ff1f3d', from: '-10deg', to: '16deg', seconds: 9 },
  { x: '52%', colour: '#3a6bff', from: '12deg', to: '-12deg', seconds: 13 },
  { x: '88%', colour: '#ff1f3d', from: '14deg', to: '-12deg', seconds: 11 },
];

// Every "Get in touch" button on the page leads here. The visitor can open their mail app with
// the brief already laid out, or copy the address and write from wherever they read mail.
const Contact = () => (
  <footer id="contact" className="relative flex min-h-[100svh] flex-col overflow-hidden border-t border-line">
    <div aria-hidden="true" className="club-lights">
      <span className="club-floor" />
      {washes.map(({ x, colour, from, to, seconds }) => (
        <span
          key={x}
          className="festival-beam"
          style={{ '--x': x, '--beam': colour, '--from': from, '--to': to, '--sway': `${seconds}s` } as CSSProperties}
        />
      ))}
      {lasers.map(({ x, colour, from, to, seconds }) => (
        <span
          key={x}
          className="festival-laser"
          style={{ '--x': x, '--beam': colour, '--from': from, '--to': to, '--sway': `${seconds}s` } as CSSProperties}
        />
      ))}
      <span className="club-shade" />
    </div>

    <div className="relative z-10 mt-auto px-6 pb-10 pt-[36svh] sm:px-10 sm:pb-12 lg:px-16">
      <div className="wrap">
        <h2 className="display text-[clamp(3.6rem,15vw,15rem)]">Get in touch</h2>

        <div className="mt-8 grid gap-10 sm:mt-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-5">
            <p className="display display-md">Bring us in early</p>
            <p className="lede muted mt-3 max-w-[30rem]">Send us the date, city, artist, event idea, or media brief.</p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[clamp(1.25rem,2.6vw,2.4rem)] font-medium break-words">{contactEmail}</p>
            {contactPhone && <p className="lede mt-2">{contactPhone}</p>}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={contactHref} className="button">
                Email a brief
              </a>
              <CopyButton value={contactEmail} label="Copy address" />
            </div>
          </div>
        </div>

        <div className="rule mt-10 flex flex-col gap-2 pt-3 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
          <ul className="flex flex-wrap gap-x-8">
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="text-link inline-block py-3">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="muted text-sm">Website made by our freelancers © 2026</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Contact;
