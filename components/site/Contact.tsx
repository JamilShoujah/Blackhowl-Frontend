import { contactEmail, contactHref, joinHref, socialLinks } from '@/lib/content';
import CopyButton from './CopyButton';
import Headline from './Headline';
import StageLights from './StageLights';

// Every "Get in touch" button on the page leads here. Clients and freelancers each get a button
// that opens their mail app with the message already laid out; the address can also be copied.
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

        {/* Two doors, side by side from a tablet up: one for clients, one for freelancers. */}
        <div className="mt-8 grid gap-x-16 gap-y-10 sm:mt-12 sm:grid-cols-2">
          <div data-reveal="rise" className="rule pt-6">
            <p className="muted text-sm">For clients</p>
            <p className="display display-md mt-2">Need our services?</p>
            <p className="lede muted mt-3 max-w-[30rem]">Send us the date, city, artist, event idea, or media brief.</p>
            <a href={contactHref} className="button mt-6 w-full sm:w-auto">
              Email a brief
            </a>
          </div>

          <div data-reveal="rise" className="rule pt-6">
            <p className="muted text-sm">For freelancers</p>
            <p className="display display-md mt-2">Want to hop on board?</p>
            <p className="lede muted mt-3 max-w-[30rem]">Tell us what you do, where you are based, and show us your work.</p>
            <a href={joinHref} className="button button-quiet mt-6 w-full sm:w-auto">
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
