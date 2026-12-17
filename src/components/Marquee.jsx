import { MARQUEE_ITEMS } from '../data/portfolioData';

export default function Marquee() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Technical focus areas"
      className="overflow-hidden border-y border-slate-800/80 bg-navy-900/60 py-3.5"
    >
      <div className="animate-marquee flex items-center gap-8">
        {repeatedItems.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex items-center gap-8 whitespace-nowrap"
          >
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-slate-300 sm:text-sm">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-teal-400"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
