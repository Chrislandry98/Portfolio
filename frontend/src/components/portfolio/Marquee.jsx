import { marquee } from "../../content";

export const Marquee = () => {
  const row = [...marquee, ...marquee];
  return (
    <div data-testid="editorial-marquee" className="relative border-y border-white/10 bg-[#0B0C10] py-6 md:py-8 overflow-hidden">
      <div className="marquee-track flex w-max gap-10 md:gap-14 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 md:gap-14 font-display text-3xl md:text-5xl font-medium tracking-tight text-zinc-200">
            {w}
            <span className="text-emerald-500 text-xl md:text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
