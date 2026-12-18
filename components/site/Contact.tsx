import { Facebook, Instagram } from 'lucide-react';
import { contactEmail, contactHref, joinHref, socialLinks } from '@/lib/content';
import CopyButton from './CopyButton';
import Headline from './Headline';
import StageLights from './StageLights';

// The two doors: one for clients, one for freelancers. The wording is the client's own
// (18 December 2026). Each button opens the visitor's mail app with the subject filled in.
const doors = [
  {
    audience: 'For clients',
    title: 'Need a hand?',
    text: "Whether it's a live show, a tour, a festival or a creative production, we'd like to hear about it.",
    href: contactHref,
    label: 'Hit us up',
    look: 'button',
  },
  {
    audience: 'For freelancers',
    title: 'Want to hop on board?',
    text: "We're always looking to connect with talented people across live production, artist management and creative operations. Tell us what you do, where you're based, and show us your work.",
    href: joinHref,
    label: 'Join the pack',
    look: 'button button-quiet',
  },
];

// The networks that are shown as an icon. Any other falls back to its name in words.
const socialIcons: Record<string, typeof Instagram | undefined> = { Instagram, Facebook };

// Every "Get in touch" button on the page leads here. On a laptop the section is one table of
// three columns: a small label, the words, and what to press. The last line keeps to the same
// columns.
const Contact = () => (
  <footer id="contact" className="relative flex flex-col overflow-hidden border-t border-line">
    {/* White stage light through haze. It comes up from dark as the footer is reached
        (data-reveal) and rests while the footer is off screen (data-live). */}
    <div aria-hidden="true" className="club-lights" data-reveal="lights" data-live="">
      <StageLights />
      <span className="club-shade" />
    </div>

    <div className="relative z-10 mt-auto px-6 pb-10 pt-24 sm:pt-32 sm:px-10 sm:pb-12 lg:px-16">
      <div className="wrap">
        <Headline text="Get in touch" className="text-[clamp(3.6rem,15vw,15rem)]" />

        {/* One ruled row for each door. Stacked on a phone; on a tablet the button stands to the
            right of the words; on a laptop the label, the words and the button are three columns
            (the wrapper around the first two dissolves), set on one baseline. The label and the
            sentence are lighter than the page's grey (.muted): the lights pass behind them, and
            against the brightest of the light that grey is too faint to read with ease. */}
        <div className="mt-8 sm:mt-12">
          {doors.map(({ audience, title, text, href, label, look }) => (
            <div
              key={title}
              data-reveal="rise"
              className="rule py-8 sm:flex sm:items-center sm:justify-between sm:gap-10 lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-x-8"
            >
              <div className="lg:contents">
                <p className="text-sm text-bone/80 lg:col-span-3">{audience}</p>
                <div className="mt-2 lg:col-span-6 lg:mt-0">
                  <h3 className="display display-md">{title}</h3>
                  <p className="lede mt-3 max-w-[30rem] text-pretty text-bone/80">{text}</p>
                </div>
              </div>
              <a href={href} className={`${look} mt-6 w-full shrink-0 sm:mt-0 sm:w-48 lg:col-span-3 lg:justify-self-end`}>
                {label}
              </a>
            </div>
          ))}
        </div>

        {/* No reveal on this last line: it sits at the very end of the page, where a reveal might never fire. */}
        <div className="rule grid gap-3 pt-6 lg:grid-cols-12 lg:items-baseline lg:gap-x-8">
          <div className="flex flex-wrap items-center gap-2 lg:col-span-3">
            <p className="muted text-sm">Follow us on</p>
            <ul className="flex flex-wrap">
              {socialLinks.map(({ label, href }) => {
                const Icon = socialIcons[label];

                return (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={Icon && label}
                      className="flex h-11 min-w-11 items-center justify-center px-2 text-sm transition-colors hover:text-aurora-green active:text-aurora-green"
                    >
                      {Icon ? <Icon aria-hidden="true" className="h-6 w-6" /> : label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* For visitors with no mail app set up: the address is not printed, so it can be copied. */}
          <p className="muted text-sm lg:col-span-5">
            No mail app? <CopyButton value={contactEmail} label="Copy our address" />
          </p>

          {/* Stacked, the two lines above are as tall as a finger needs and this one is not: the
              margin keeps the three evenly apart. */}
          <p className="muted text-sm max-lg:mt-3 lg:col-span-4 lg:justify-self-end">
            Website made by our freelancers © 2026
          </p>
        </div>
      </div>
    </div>
  </footer>
);

export default Contact;
