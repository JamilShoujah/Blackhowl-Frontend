import { Minus, Plus } from 'lucide-react';
import { projectsFor, services } from '@/lib/content';
import Headline from './Headline';

const two = (n: number) => String(n).padStart(2, '0');

// The four services stand side by side. Each one opens (a native <details>, so it works with no
// script and from the keyboard) to list who it was done for, best known first.
// A service is exactly four pieces (number, title, sentence, list), each on a row shared with
// its neighbours (.service in app/globals.css), so keep it to those four direct children.
const Services = () => (
  <section id="services" className="section section-raised">
    <div className="wrap">
      <Headline text="Our services" className="display-xl" />

      <ol className="service-row mt-8 sm:mt-16">
        {services.map((service, index) => {
          const credits = projectsFor(service.roleMatch);

          return (
            <li key={service.title} data-reveal="rise" className="rule service">
              <p aria-hidden="true" className="display display-md muted">{two(index + 1)}</p>
              {/* The "&" is tied to the word after it, so no line ends on it. */}
              <h3 className="display display-md service-title text-balance">
                {service.title.replace(' & ', ' &\u00a0')}
              </h3>
              <p className="muted service-text leading-relaxed">{service.description}</p>

              {/* Always the fourth piece, even when empty, so the rows stay in step. */}
              {credits.length === 0 ? (
                <div />
              ) : (
                <details className="service-more">
                  <summary>
                    <span className="flex items-center gap-2">
                      <Plus aria-hidden="true" className="service-plus h-4 w-4" />
                      <Minus aria-hidden="true" className="service-minus h-4 w-4" />
                      Clients and projects
                    </span>
                    <span className="muted text-sm tabular-nums">{two(credits.length)}</span>
                  </summary>
                  <ul>
                    {credits.map(({ name, year }) => (
                      <li key={name} className="rule service-credit">
                        <span className="font-medium">{name}</span>
                        {/* The data mixes "2014 - 2015", "2024-2025" and "2024–2026": one dash here. */}
                        <span className="muted whitespace-nowrap text-sm tabular-nums">
                          {year.replace(/\s*[-–]\s*/, '–')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default Services;
