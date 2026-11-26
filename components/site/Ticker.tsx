// The pack line, running as a stage-side ticker. Decorative: the words are in the logo already.
const Ticker = () => {
  const run = Array.from({ length: 4 }, (_, index) => (
    <span key={index} className="flex items-center gap-8 pr-8">
      We work in packs
      <span className="block h-[0.42em] w-[0.42em] rounded-full border border-bone/60" />
    </span>
  ));

  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line py-5 sm:py-6">
      <div className="display ticker flex text-[clamp(2.4rem,5vw,5rem)] text-bone/30">
        <div className="flex">{run}</div>
        <div className="flex">{run}</div>
      </div>
    </div>
  );
};

export default Ticker;
