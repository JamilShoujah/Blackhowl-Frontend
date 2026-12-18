import { steps } from '@/lib/content';

// The four steps are a real sequence, marked by the moon filling toward show day and emptying after it.
const litPaths = [null, 'M24,4A20,20 0 0 1 24,44Z', 'M24,4A20,20 0 0 1 24,44A20,20 0 0 1 24,4Z', 'M24,4A20,20 0 0 0 24,44Z'];

const MoonPhase = ({ phase }: { phase: number }) => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="h-11 w-11">
    {litPaths[phase] && <path d={litPaths[phase]} fill="currentColor" />}
    <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const Process = () => (
  <section id="process" className="section">
    <div className="wrap">
      <h2 className="display display-xl">From first call to load-out</h2>

      <ol className="mt-10 grid grid-cols-2 gap-x-6 sm:mt-16 sm:gap-x-10 lg:grid-cols-4">
        {steps.map(({ title, detail }, index) => (
          <li key={title} className="rule py-7 sm:py-9">
            <MoonPhase phase={index} />
            <h3 className="display display-md mt-5 sm:mt-6">{title}</h3>
            <p className="muted mt-3 max-w-[22rem] leading-relaxed sm:text-lg">{detail}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
