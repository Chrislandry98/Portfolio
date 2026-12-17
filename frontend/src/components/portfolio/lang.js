import { createContext, useContext } from "react";

export const LangContext = createContext({ lang: "fr", setLang: () => {} });

export const useT = () => {
  const { lang } = useContext(LangContext);
  return (v) => (v && typeof v === "object" && "fr" in v ? v[lang] : v);
};

export const useLang = () => useContext(LangContext);

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};
