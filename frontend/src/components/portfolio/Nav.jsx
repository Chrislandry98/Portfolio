import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { useLang, useT, scrollToId } from "./lang";
import { ui } from "../../content";

const LINKS = ["profile", "certs", "projects", "labs", "experience", "contact"];

export const Nav = () => {
  const { lang, setLang } = useLang();
  const t = useT();
  const [open, setOpen] = useState(false);
  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <header data-testid="nav-header" className="fixed top-0 inset-x-0 z-50 bg-[#08090C]/85 backdrop-blur-xl border-b border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 h-16 flex items-center justify-between">
        <button data-testid="nav-logo-monogram" onClick={() => go("top")} className="flex items-center gap-3 group">
          <span className="transition-transform duration-500 group-hover:rotate-[60deg]"><Logo /></span>
          <span className="font-mono text-xs tracking-[0.2em] text-zinc-300 hidden sm:inline">TAKAM<span className="text-emerald-400">.</span>NZOTCHA</span>
        </button>
        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map((id) => (
            <button key={id} data-testid={`nav-link-${id}`} onClick={() => go(id)} className="nav-link font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-zinc-50 transition-colors">
              {t(ui.nav[id])}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button data-testid="lang-toggle-button" onClick={() => setLang(lang === "fr" ? "en" : "fr")} className="relative flex items-center rounded-full border border-white/15 p-1 font-mono text-xs">
            {["fr", "en"].map((l) => (
              <span key={l} className={`px-3 py-1 rounded-full transition-colors duration-300 ${lang === l ? "bg-emerald-500 text-black" : "text-zinc-400"}`}>{l.toUpperCase()}</span>
            ))}
          </button>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen(!open)} className="lg:hidden p-2 text-zinc-200" aria-label="menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div data-testid="nav-mobile-menu" className="lg:hidden border-t border-white/10 bg-[#08090C] px-5 py-6 flex flex-col gap-5">
          {LINKS.map((id, i) => (
            <button key={id} data-testid={`nav-mobile-link-${id}`} onClick={() => go(id)} className="text-left font-display text-2xl text-zinc-100">
              <span className="font-mono text-xs text-emerald-400 mr-3">0{i + 1}</span>{t(ui.nav[id])}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
