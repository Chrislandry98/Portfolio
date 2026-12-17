import { useEffect, useState } from "react";
import Lenis from "lenis";
import { LangContext } from "./components/portfolio/lang";
import { Nav } from "./components/portfolio/Nav";
import { Hero } from "./components/portfolio/Hero";
import { Marquee } from "./components/portfolio/Marquee";
import { Profile } from "./components/portfolio/Profile";
import { Certifications } from "./components/portfolio/Certifications";
import { Projects } from "./components/portfolio/Projects";
import { Labs } from "./components/portfolio/Labs";
import { Experience } from "./components/portfolio/Experience";
import { Contact } from "./components/portfolio/Contact";

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "fr");

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    window.__lenis = lenis;
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="App grain">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Profile />
          <Certifications />
          <Projects />
          <Labs />
          <Experience />
          <Contact />
        </main>
      </div>
    </LangContext.Provider>
  );
}

export default App;
