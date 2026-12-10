import { useEffect, useState } from "react";
import { nav } from "../data.js";

export default function Navbar({ theme, toggle }) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    nav.forEach((n) => { const el = document.getElementById(n.toLowerCase()); el && io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="bar" role="banner">
      <a href="#home" className="logo" aria-label="Joedre Marl Villanueva, home">JMV<span>.</span></a>

      <nav aria-label="Main">
        {nav.map((n) => (
          <a key={n} href={`#${n.toLowerCase()}`} className={active === n.toLowerCase() ? "on" : ""}>{n}</a>
        ))}
      </nav>

      <button className="theme" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
        {theme === "dark"
          ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>}
      </button>
    </header>
  );
}