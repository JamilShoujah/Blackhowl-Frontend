import { projectsFor, services } from '@/lib/content';
import Headline from './Headline';

const two = (n: number) => String(n).padStart(2, '0');

// Set like a festival bill: each service is a numbered line, with its sentence and the shows it played.
const Services = () => (
  <section id="services" className="section section-raised">
    <div className="wrap">
      <Headline text="Our services" className="display-xl" />

      <ol className="mt-8 border-b border-line sm:mt-16">
        {services.map((service, index) => {
          const credits = projectsFor(service.roleMatch);

          return (
            // The row's line draws first, then its two parts rise in turn: the number with its title, then the body.
            <li key={service.title} data-reveal="rule" className="rule bill-row">
              {/* One piece, so that the number and the title hold under the header and let go together. */}
              <div className="bill-head">
                <p aria-hidden="true" className="display display-lg bill-no">{two(index + 1)}</p>
                {/* The "&" is tied to the word after it, so no line ends on it where text-balance is missing. */}
                <h3 className="display display-lg bill-title text-balance">
                  {service.title.replace(' & ', ' &\u00a0')}
                </h3>
              </div>
              <div className="bill-body">
                <p className="muted max-w-[32rem] text-balance text-lg leading-relaxed">{service.description}</p>
                {credits.length > 0 && (
                  <>
                    <p className="muted mt-8 flex justify-between pb-3 text-sm tabular-nums">
                      <span>Credits</span>
                      <span aria-hidden="true">{two(credits.length)}</span>
                    </p>
                    <ul>
                      {credits.map(({ name, year }) => (
                        <li key={name} className="rule bill-credit">
                          <span className="display display-md text-balance">{name}</span>
                          {/* The data mixes "2014 - 2015", "2024-2025" and "2024–2026": one dash here.
                              leading-none: the year's line box must not set the height of a one-line credit. */}
                          <span className="muted whitespace-nowrap text-sm leading-none tabular-nums">
                            {year.replace(/\s*[-–]\s*/, '–')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default Services;
