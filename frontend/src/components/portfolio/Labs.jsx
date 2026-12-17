import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { SectionHead } from "./Reveal";
import { useT } from "./lang";
import { labs } from "../../content";

const SPANS = ["lg:col-span-2", "", "", "", "", "lg:col-span-2", "", "", "lg:col-span-2"];

const LabCard = ({ lab, i }) => {
  const t = useT();
  const wide = SPANS[i] !== "";
  return (
    <motion.article
      data-testid={`cyberlab-card-${lab.id}`}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`lab-card group ${SPANS[i]}`}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
        <span className="text-zinc-400">lab_{String(i + 1).padStart(2, "0")}</span>
        <span className="text-emerald-400">[{t(lab.cat)}]</span>
      </div>
      <h3 className={`font-display font-semibold text-zinc-50 mt-8 leading-tight ${wide ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>{t(lab.title)}</h3>
      <p className="mt-4 text-sm text-zinc-400 leading-relaxed">{t(lab.desc)}</p>
      <div className="mt-auto pt-8 font-mono text-xs text-zinc-300 flex items-start gap-2">
        <Terminal size={13} className="text-emerald-400 mt-[2px] shrink-0" />
        <span><span className="text-emerald-400">$ </span>{lab.tools.join(" · ")} <span className="caret align-middle" /></span>
      </div>
    </motion.article>
  );
};

export const Labs = () => {
  const t = useT();
  return (
    <section id="labs" data-testid="cyberlabs-section" className="section">
      <div className="wrap">
        <SectionHead eyebrow={t(labs.eyebrow)} title={t(labs.title)}>
          <p className="mt-6 text-zinc-400">{t(labs.sub)}</p>
        </SectionHead>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 auto-rows-fr">
          {labs.items.map((lab, i) => <LabCard key={lab.id} lab={lab} i={i} />)}
        </div>
      </div>
    </section>
  );
};
