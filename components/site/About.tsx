import Image from 'next/image';
import { firstYear } from '@/lib/content';
import Headline from './Headline';

const About = () => (
  <section id="about" className="section">
    <div className="wrap">
      <Headline text="The crew behind the show" className="display-xl text-balance" />

      <div className="mt-8 grid gap-x-16 gap-y-8 sm:mt-14 sm:gap-y-12 lg:grid-cols-12">
        <div className="flex flex-col gap-8 sm:gap-10 lg:col-span-5">
          <div>
            <p data-reveal="rise" className="lede muted max-w-[32rem]">
              We are a crew of creative freelancers moving through the parts of a live experience most people never
              see: the plans, the road, the artists, the camera angles, the pressure, the details, the seconds before
              the crowd erupts.
            </p>
            <p data-reveal="rise" className="lede mt-6 max-w-[32rem]">
              On the road since {firstYear}, from Beirut and Byblos to Al Ain, Sydney and Tokyo.
            </p>
          </div>
          {/* The faint plate is what the curtain opens onto while a photo is still loading.
              Both photos here are "-no-logo" copies: the originals have the logo printed into
              their bottom right corner, where a frame cuts it in half. This one is narrower than
              its frame, so it gives up sky (object-bottom), not the feet of the people in it. */}
          <div data-reveal="curtain" className="relative aspect-[3/2] overflow-hidden bg-bone/5 lg:mt-auto">
            <Image
              src="/media/blackhowl/byblos-crew-day-no-logo.jpg"
              alt="Black Howl crew in the stands above a festival site by the sea"
              fill
              className="object-cover object-bottom"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div data-reveal="curtain" className="relative aspect-[4/3] overflow-hidden bg-bone/5">
            <Image
              src="/media/blackhowl/crew-backstage-arena-no-logo.jpg"
              alt="Black Howl crew on stage in an arena before a show"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <p data-reveal="rise" className="display display-md mt-6 max-w-[28rem]">
            The best work happens where the audience cannot see it.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
