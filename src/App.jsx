import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import BackgroundFX from "./components/BackgroundFX.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Experience from "./components/Experience.jsx";
import Gallery from "./components/Gallery.jsx";
import Splash from "./components/Splash.jsx";

function useTheme() {
  const switching = useRef(false);
  const [theme, setTheme] = useState(() => {
    try { const s = localStorage.getItem("theme"); if (s) return s; } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  function toggle(event) {
    if (switching.current) return;

    const changeTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
    if (!document.startViewTransition) {
      changeTheme();
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const root = document.documentElement;
    root.style.setProperty("--theme-origin", `${x}px ${y}px`);
    root.style.setProperty("--theme-radius", `${radius + 2}px`);
    root.classList.add("theme-wave");
    switching.current = true;

    const transition = document.startViewTransition(() => flushSync(changeTheme));
    const finish = () => {
      root.classList.remove("theme-wave");
      root.style.removeProperty("--theme-origin");
      root.style.removeProperty("--theme-radius");
      switching.current = false;
    };
    transition.finished.then(finish, finish);
  }

  return [theme, toggle];
}

export default function App() {
  const [theme, toggle] = useTheme();
  const [entryPhase, setEntryPhase] = useState("loading");
  const revealed = entryPhase !== "loading";
  const content = useRef(null);

  useLayoutEffect(() => {
    if (!revealed) return;
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
  }, [revealed]);

  useEffect(() => {
    if (entryPhase === "entered") content.current.focus({ preventScroll: true });
  }, [entryPhase]);

  return (
    <>
      {revealed && (
        <>
          <BackgroundFX />
          <Navbar theme={theme} toggle={toggle} />
          <main ref={content} tabIndex={-1} className="portfolio-entered">
            <Hero />
            <About />
            <div className="section skills-experience">
              <Skills />
              <Experience />
            </div>
            <Projects />
            <Gallery />
            <Contact />
          </main>
          <Footer />
        </>
      )}
      {entryPhase !== "entered" && <Splash onPhaseChange={setEntryPhase} />}
    </>
  );
}
