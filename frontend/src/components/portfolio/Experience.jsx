import { SectionHead, Reveal } from "./Reveal";
import { useT } from "./lang";
import { experience } from "../../content";

export const Experience = () => {
  const t = useT();
  return (
    <section id="experience" data-testid="experience-section" className="section bg-[#0B0C10] border-y border-white/5">
      <div className="wrap">
        <SectionHead eyebrow={t(experience.eyebrow)} title={t(experience.title)} />
        <div data-testid="experience-timeline" className="relative border-l border-white/10 ml-1 md:ml-0">
          {experience.items.map((e, i) => (
            <Reveal key={e.id} delay={i * 0.08} className="relative pl-8 md:pl-12 pb-14 last:pb-0" data-testid={`experience-item-${e.id}`}>
              <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(16,185,129,0.15)]" />
              <div className="grid md:grid-cols-[220px_1fr] gap-3 md:gap-10">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400 pt-1">{t(e.period)}</p>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-zinc-50 font-semibold">{t(e.role)}</h3>
                  <p className="mt-1 text-zinc-400">{e.org}</p>
                  <ul className="mt-5 space-y-2">
                    {e.bullets.map((b, j) => <li key={j} className="text-sm sm:text-base text-zinc-300 flex gap-3"><span className="text-zinc-500">—</span>{t(b)}</li>)}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24"><p className="eyebrow mb-8">{t(experience.skillsTitle)}</p></Reveal>
        <div data-testid="skills-grid" className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
          {experience.skills.map((s, i) => (
            <Reveal key={i} delay={i * 0.05} className="border-r border-b border-white/10 p-6 md:p-8 hover:bg-white/[0.02] transition-colors">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-3">{t(s.g)}</p>
              <p className="text-zinc-100">{s.v}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
