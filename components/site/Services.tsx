import Image from 'next/image';
import { projectsFor, services } from '@/lib/content';
import Headline from './Headline';

// Set like a festival bill: each service is a line on the poster, with the shows it played.
const Services = () => (
  <section id="services" className="section section-raised">
    <div className="wrap">
      <Headline text="Our services" className="display-xl" />

      <ul className="mt-8 sm:mt-16">
        {services.map((service) => (
          // The row's line draws first, then its three parts rise in turn: title, description, credits.
          <li
            key={service.title}
            data-reveal="rule"
            className="rule grid gap-x-12 gap-y-4 py-8 lg:grid-cols-12 lg:py-12"
          >
            <div className="flex items-start gap-5 lg:col-span-6">
              <Image
                src={service.iconImage}
                alt=""
                aria-hidden="true"
                width={96}
                height={96}
                className="service-icon mt-1 h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
              />
              <h3 className="display display-lg">{service.title}</h3>
            </div>
            <p className="muted max-w-[28rem] text-lg leading-relaxed lg:col-span-3">{service.description}</p>
            <p className="max-w-[28rem] leading-relaxed lg:col-span-3">
              {projectsFor(service.roleMatch)
                .map(({ name }) => name)
                .join(', ')}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
