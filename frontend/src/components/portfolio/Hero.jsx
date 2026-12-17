import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { useT, scrollToId } from "./lang";
import { ui } from "../../content";

const ease = [0.22, 1, 0.36, 1];
const LINES = ["Chris Landry", "Takam", "Nzotcha"];

const MaskLine = ({ children, i, className = "" }) => (
  <span className="block overflow-hidden pb-[0.06em]">
    <motion.span className={`block ${className}`} initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease }}>
      {children}
    </motion.span>
  </span>
);

const Portrait = ({ y }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 16 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <motion.div style={{ y }} className="relative w-full max-w-[420px] mx-auto lg:mx-0 [perspective:1100px]">
      <motion.div
        onMouseMove={onMove} onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1.4, delay: 0.5, ease }}
        className="relative aspect-[4/5] hud-frame"
      >
        <img data-testid="hero-portrait-image" src="/chris-portrait.jpg" alt="Chris Landry Takam Nzotcha" className="absolute inset-0 w-full h-full object-cover object-[50%_30%] portrait-grade" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090C]/80 via-transparent to-transparent" />
        <div className="scanline" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[11px] text-zinc-300" style={{ transform: "translateZ(40px)" }}>
          <span>ID // CT-NZOTCHA</span>
          <span className="flex items-center gap-1"><MapPin size={12} className="text-emerald-400" />45.50°N 73.56°W</span>
        </div>
      </motion.div>
      <span className="hud-corner tl" /><span className="hud-corner tr" /><span className="hud-corner bl" /><span className="hud-corner br" />
    </motion.div>
  );
};

export const Hero = () => {
  const t = useT();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section id="top" ref={ref} data-testid="hero-section" className="relative min-h-screen pt-28 pb-16 md:pt-36 overflow-hidden">
      <div className="grid-bg absolute inset-0 pointer-events-none" />
      <div className="hero-glow" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-[1.35fr_1fr] gap-14 lg:gap-10 items-center">
        <motion.div style={{ y: textY }}>
          <motion.div data-testid="hero-status-pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-4 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-emerald-300 mb-8">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
            {t(ui.status)}
          </motion.div>
          <h1 data-testid="hero-headline" className="font-display font-semibold uppercase tracking-[-0.03em] leading-[0.88] text-[15vw] sm:text-[12vw] lg:text-[7.4vw] xl:text-[7rem] text-zinc-50">
            {LINES.map((l, i) => (
              <MaskLine key={l} i={i} className={i === 2 ? "text-emerald-400" : ""}>{l}</MaskLine>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-10 grid sm:grid-cols-2 gap-6 max-w-2xl">
            <div className="border-l border-emerald-500/60 pl-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400 mb-1">01</p>
              <p className="text-zinc-100 font-medium">{t(ui.role1)}</p>
            </div>
            <div className="border-l border-amber-500/60 pl-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400 mb-1">02</p>
              <p className="text-zinc-100 font-medium">{t(ui.role2)}</p>
            </div>
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.15 }} className="mt-8 max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed">
            {t(ui.heroIntro)}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.3 }} className="mt-10 flex flex-wrap gap-4">
            <button data-testid="hero-cta-projects" onClick={() => scrollToId("projects")} className="btn-primary group">
              {t(ui.ctaProjects)} <ArrowDownRight size={18} className="transition-transform duration-300 group-hover:rotate-[-45deg]" />
            </button>
            <button data-testid="hero-cta-contact" onClick={() => scrollToId("contact")} className="btn-ghost">{t(ui.ctaContact)}</button>
          </motion.div>
        </motion.div>
        <Portrait y={photoY} />
      </div>
    </section>
  );
};
