import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 28, className = "", ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    {...rest}
  >
    {children}
  </motion.div>
);

export const SectionHead = ({ eyebrow, title, children }) => (
  <Reveal className="mb-14 md:mb-20 max-w-3xl">
    <p className="eyebrow mb-5">{eyebrow}</p>
    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-zinc-50 leading-[1.02]">
      {title}
    </h2>
    {children}
  </Reveal>
);
