import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Workflow, Check } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { useT } from "./lang";
import { profile } from "../../content";

const ICONS = { cyber: ShieldCheck, functional: Workflow };

const Pillar = ({ p }) => {
  const t = useT();
  return (
    <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} data-testid="profile-skills-grid" className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16">
      <p className="text-lg sm:text-xl text-zinc-200 leading-relaxed">{t(p.summary)}</p>
      <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
        {p.points.map((pt, i) => (
          <li key={i} className="flex gap-3 text-sm sm:text-base text-zinc-300 border-t border-white/10 pt-4">
            <Check size={16} className={`mt-1 shrink-0 ${p.id === "cyber" ? "text-emerald-400" : "text-amber-400"}`} />{t(pt)}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export const Profile = () => {
  const t = useT();
  const [active, setActive] = useState("cyber");
  const p = profile.pillars.find((x) => x.id === active);

  return (
    <section id="profile" data-testid="profile-matrix-section" className="section">
      <div className="wrap">
        <SectionHead eyebrow={t(profile.eyebrow)} title={t(profile.title)} />
        <Reveal className="flex flex-col sm:flex-row gap-3 mb-12">
          {profile.pillars.map((x) => {
            const Icon = ICONS[x.id];
            const on = x.id === active;
            return (
              <button key={x.id} data-testid={x.id === "cyber" ? "tab-cybersecurity" : "tab-functional-analysis"} onClick={() => setActive(x.id)}
                className={`flex items-center gap-3 rounded-full px-6 py-3 border transition-colors duration-300 text-sm sm:text-base ${on ? (x.id === "cyber" ? "bg-emerald-500 text-black border-emerald-500" : "bg-amber-400 text-black border-amber-400") : "border-white/15 text-zinc-300 hover:border-white/40"}`}>
                <Icon size={18} />{t(x.label)}
              </button>
            );
          })}
        </Reveal>
        <Pillar key={p.id} p={p} />

        <div className="mt-28">
          <Reveal><p className="eyebrow mb-10">{t(profile.methodTitle)}</p></Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 border-t border-white/10">
            {profile.method.map((m, i) => (
              <Reveal key={i} delay={i * 0.08} className="method-cell group" data-testid={`method-step-${i + 1}`}>
                <span className="font-mono text-xs text-zinc-500 group-hover:text-emerald-400 transition-colors">0{i + 1}</span>
                <h3 className="font-display text-2xl text-zinc-50 mt-6 mb-3">{t(m.t)}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{t(m.d)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
