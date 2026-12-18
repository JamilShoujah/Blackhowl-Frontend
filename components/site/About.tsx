import Image from 'next/image';
import { firstYear } from '@/lib/content';
import Headline from './Headline';

const About = () => (
  <section id="about" className="section">
    <div className="wrap">
      <Headline text="Our pack" className="display-xl text-balance" />

      <div className="mt-8 grid gap-x-16 gap-y-8 sm:mt-14 sm:gap-y-12 lg:grid-cols-12">
        <div className="flex flex-col gap-8 sm:gap-10 lg:col-span-5">
          <div>
            {/* The client's own words, 18 December 2026. Her one paragraph is set as two. Neither
                ends on a word alone, and a no-break space keeps "Al Ain" on one line. */}
            <p data-reveal="rise" className="lede muted max-w-[32rem] text-pretty">
              Black Howl is a pack, not an agency. Event crews who build the show and run it, shoot crews who
              capture it, and independent photographers, videographers, designers, and coders who make it better.
            </p>
            <p data-reveal="rise" className="lede mt-6 max-w-[32rem] text-balance">
              We&apos;ve been on the road since {firstYear}, from Beirut and Byblos to Al&nbsp;Ain, Sydney, and Tokyo.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {/* Supplied by the client. The frame has the photo's own shape, so nobody at either end
              of the group is cropped out. The faint plate is what the curtain opens onto while the
              photo is still loading. The photo is always in colour (.in-colour, app/globals.css). */}
          <div data-reveal="curtain" className="relative aspect-[1780/884] overflow-hidden bg-bone/5">
            <Image
              src="/media/drive/beauty-and-the-beast.png"
              alt="Cast and crew gathered on stage in front of a painted floral backdrop"
              fill
              className="in-colour object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <p data-reveal="rise" className="display display-md mt-6 max-w-[28rem]">
            Seamless on stage, relentless behind it.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
