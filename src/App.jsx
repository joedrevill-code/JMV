import { useEffect, useState } from "react";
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

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { const s = localStorage.getItem("theme"); if (s) return s; } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  return [theme, () => setTheme(theme === "dark" ? "light" : "dark")];
}

export default function App() {
  const [theme, toggle] = useTheme();
  return (
    <>
      <BackgroundFX />
      <Navbar theme={theme} toggle={toggle} />
      <main>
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
  );
}