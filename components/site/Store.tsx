import Image from 'next/image';
import { storeHref, storeItems } from '@/lib/content';

// A shop window, not a checkout: nothing can be bought here yet.
const Store = () => (
  <section id="store" className="section">
    <div className="wrap">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="display display-xl">Wear the pack</h2>
          <p className="lede muted mt-6 max-w-[34rem]">
            Crew kit for the people on both sides of the stage. The first drop is on its way.
          </p>
        </div>
        <a href={storeHref} className="button w-full sm:w-auto sm:self-start lg:self-auto">
          Ask about merch
        </a>
      </div>

      <ul className="swipe-rail mt-10 grid gap-x-4 gap-y-10 sm:grid-cols-3">
        {storeItems.map(({ name, detail, image, alt, span, aspect }) => (
          <li key={name} className={`flex flex-col ${span}`}>
            <div className={`store-image relative overflow-hidden bg-slate ${aspect}`}>
              <Image src={image} alt={alt} fill className="object-cover object-top" sizes="(max-width: 640px) 100vw, 66vw" />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <h3 className="display display-md">{name}</h3>
              <p className="muted mt-1 shrink-0 text-sm">Coming soon</p>
            </div>
            <p className="muted mt-1.5">{detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Store;
