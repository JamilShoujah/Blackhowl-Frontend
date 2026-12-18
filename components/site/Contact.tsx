import { Facebook, Instagram } from 'lucide-react';
import { contactEmail, contactHref, joinHref, socialLinks } from '@/lib/content';
import CopyButton from './CopyButton';
import Headline from './Headline';
import StageLights from './StageLights';

// The networks that are shown as an icon. Any other falls back to its name in words.
const socialIcons: Record<string, typeof Instagram> = { Instagram, Facebook };

// Every "Get in touch" button on the page leads here. Clients and freelancers each get a button
// that opens their mail app with the subject filled in; the address can also be copied.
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

        {/* Two doors, side by side from a tablet up: one for clients, one for freelancers. Each is a
            column with its button at the foot, so the two buttons line up whatever the text runs to. */}
        <div className="mt-8 grid gap-x-16 gap-y-10 sm:mt-12 sm:grid-cols-2">
          <div data-reveal="rise" className="rule flex flex-col pt-6">
            <p className="muted text-sm">For clients</p>
            <p className="display display-md mt-2">Need a hand?</p>
            <p className="lede muted mb-6 mt-3 max-w-[30rem]">
              Whether it&apos;s a live show, a tour, a festival or a creative production, we&apos;d like to hear
              about it.
            </p>
            <a href={contactHref} className="button mt-auto w-full sm:w-auto sm:self-start">
              Hit us up
            </a>
          </div>

          <div data-reveal="rise" className="rule flex flex-col pt-6">
            <p className="muted text-sm">For freelancers</p>
            <p className="display display-md mt-2">Want to hop on board?</p>
            <p className="lede muted mb-6 mt-3 max-w-[30rem]">
              We&apos;re always looking to connect with talented people across live production, artist management
              and creative operations. Tell us what you do, where you&apos;re based, and show us your work.
            </p>
            <a href={joinHref} className="button button-quiet mt-auto w-full sm:w-auto sm:self-start">
              Join the pack
            </a>
          </div>
        </div>

        {/* For visitors with no mail app set up: the address is not printed, so it can be copied. */}
        <div data-reveal="rise" className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="muted text-sm">No mail app?</p>
          <CopyButton value={contactEmail} label="Copy our address" />
        </div>

        {/* No reveal on this last row: it sits at the very end of the page, where a reveal might never fire. */}
        <div className="rule mt-10 flex flex-col gap-4 pt-6 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="muted text-sm">Follow us on</p>
            <ul className="flex flex-wrap items-center gap-3">
              {socialLinks.map(({ label, href }) => {
                const Icon = socialIcons[label];

                return (
                  <li key={label}>
                    {Icon ? (
                      <a href={href} aria-label={label} className="icon-button">
                        <Icon aria-hidden="true" className="h-6 w-6" />
                      </a>
                    ) : (
                      <a href={href} className="text-link inline-block py-3">
                        {label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="muted text-sm">Website made by our freelancers © 2026</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Contact;
