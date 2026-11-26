import Image from 'next/image';
import { firstYear } from '@/lib/content';

const About = () => (
  <section id="about" className="section">
    <div className="wrap">
      <h2 className="display display-xl text-balance">The crew behind the lights</h2>

      <div className="mt-8 grid gap-x-16 gap-y-8 sm:mt-14 sm:gap-y-12 lg:grid-cols-12">
        <div className="flex flex-col gap-8 sm:gap-10 lg:col-span-5">
          <div>
            <p className="lede muted max-w-[32rem]">
              We are a crew of creative freelancers moving through the parts of a live experience most people never
              see: the plans, the road, the artists, the camera angles, the pressure, the details, the seconds before
              the crowd erupts.
            </p>
            <p className="lede mt-6 max-w-[32rem]">
              On the road since {firstYear}, from Beirut and Byblos to Al Ain, Sydney and Tokyo.
            </p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden lg:mt-auto">
            <Image
              src="/media/blackhowl/byblos-crew-day.jpg"
              alt="Black Howl crew in the stands above a festival site by the sea"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/media/blackhowl/crew-backstage-arena.jpg"
              alt="Black Howl crew on stage in an arena before a show"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <p className="display display-md mt-6 max-w-[28rem]">The best work happens where the audience cannot see it.</p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
