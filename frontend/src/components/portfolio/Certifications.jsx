import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { SectionHead } from "./Reveal";
import { useT } from "./lang";
import { certs } from "../../content";

const TONES = {
  emerald: "text-emerald-400 border-emerald-500/40",
  cyan: "text-cyan-400 border-cyan-500/40",
  amber: "text-amber-400 border-amber-500/40",
  zinc: "text-zinc-300 border-white/20",
};

const CertCard = ({ c, i }) => {
  const t = useT();
  const big = i < 2;
  return (
    <motion.div
      data-testid={`cert-badge-${c.id}`}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`cert-card group ${big ? "lg:col-span-3 min-h-[300px]" : "lg:col-span-3 min-h-[240px]"}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className={`font-mono text-xs tracking-[0.2em] border rounded-full px-3 py-1 ${TONES[c.tone]}`}>{c.code}</span>
        <BadgeCheck className={TONES[c.tone].split(" ")[0]} size={26} />
      </div>
      <div className="mt-auto pt-10">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 mb-3">{c.issuer} · {t(c.year)}</p>
        <h3 className={`font-display font-semibold text-zinc-50 leading-tight ${big ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>{t(c.name)}</h3>
        <p className="mt-3 text-sm text-zinc-400">{t(c.kind)}</p>
      </div>
      <span className="cert-glow" />
    </motion.div>
  );
};

export const Certifications = () => {
  const t = useT();
  return (
    <section id="certs" data-testid="certifications-section" className="section bg-[#0B0C10] border-y border-white/5">
      <div className="wrap">
        <SectionHead eyebrow={t(certs.eyebrow)} title={t(certs.title)} />
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 md:gap-5">
          {certs.items.map((c, i) => <CertCard key={c.id} c={c} i={i} />)}
        </div>
      </div>
    </section>
  );
};
