import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHead, Reveal } from "./Reveal";
import { useT } from "./lang";
import { projects } from "../../content";

const Detail = ({ p }) => {
  const t = useT();
  const L = projects.labels;
  return (
    <div className="grid md:grid-cols-3 gap-8 md:gap-10 pt-4 pb-12 md:pl-[calc(5rem+2.5rem)]">
      <div>
        <p className="eyebrow mb-3">{t(L.problem)}</p>
        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{t(p.context)}</p>
        <p className="eyebrow mt-8 mb-3 !text-amber-400">{t(L.status)}</p>
        <p className="text-sm text-zinc-300 leading-relaxed">{t(p.status)}</p>
      </div>
      {[["contribution", p.contribution], ["solution", p.solution]].map(([k, list]) => (
        <div key={k}>
          <p className="eyebrow mb-3">{t(L[k])}</p>
          <ul className="space-y-3">
            {list.map((x, i) => (
              <li key={i} className="text-sm sm:text-base text-zinc-300 leading-relaxed flex gap-3"><span className="text-emerald-400 font-mono">→</span>{t(x)}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="md:col-span-3 flex flex-wrap gap-2">
        {p.tools.map((tool, i) => <span key={i} className="chip">{t(tool)}</span>)}
      </div>
    </div>
  );
};

const Row = ({ p, open, onToggle }) => {
  const t = useT();
  return (
    <div data-testid={`project-card-${p.id}`} className={`project-row ${open ? "is-open" : ""}`}>
      <button data-testid={`project-toggle-${p.id}`} onClick={onToggle} className="w-full text-left grid grid-cols-[auto_1fr_auto] items-center gap-5 md:gap-10 py-8 md:py-10 group">
        <span className="font-mono text-sm text-zinc-400 w-12 md:w-20">{p.year}</span>
        <span>
          <span className="block font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-zinc-100 group-hover:text-emerald-400 transition-colors duration-300">{p.name}</span>
          <span className="block mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">{t(p.tagline)}</span>
        </span>
        <span className={`h-11 w-11 md:h-14 md:w-14 rounded-full border border-white/20 grid place-items-center transition-[transform,background-color] duration-500 ${open ? "rotate-45 bg-emerald-500 text-black border-emerald-500" : "text-zinc-200"}`}>
          <Plus size={20} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <Detail p={p} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Projects = () => {
  const t = useT();
  const [open, setOpen] = useState("agrimind");
  return (
    <section id="projects" data-testid="projects-section" className="section">
      <div className="wrap">
        <SectionHead eyebrow={t(projects.eyebrow)} title={t(projects.title)}>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">{t(projects.hint)}</p>
        </SectionHead>
        <div className="border-t border-white/10">
          {projects.items.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05} y={20}>
              <Row p={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
