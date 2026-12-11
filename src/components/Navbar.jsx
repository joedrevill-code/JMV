import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav, profile } from "../data.js";

export default function Navbar({ theme, toggle }) {
  const [active, setActive] = useState("home");
  const header = useRef(null);
  const navigation = useRef(null);
  const stopSlide = useRef(null);
  const [compact, setCompact] = useState(() => window.scrollY >= 130);
  const [badged, setBadged] = useState(() => window.scrollY >= 130);

  useEffect(() => {
    const sections = nav.map((page) => document.getElementById(page.toLowerCase())).filter(Boolean);
    const main = document.querySelector("main");
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const progress = Math.min(1, Math.max(0, scrollY / 260));
      const bar = header.current;
      bar?.style.setProperty("--bar-progress", progress);
      setCompact(progress >= .5);
      if (progress >= .5) setBadged(true);
      else if (progress === 0 && !stopSlide.current) setBadged(false);

      // Sections without a nav link keep the underline on the preceding linked section.
      if (!sections.length) return;
      const viewportHeight = window.innerHeight;
      const atEnd = scrollY > 0 && scrollY + viewportHeight >= document.documentElement.scrollHeight - 2;
      const readingLine = Math.max(viewportHeight * .27, (bar?.getBoundingClientRect().bottom ?? 0) + 20);
      let current = sections[0];
      if (atEnd) {
        current = sections[sections.length - 1];
      } else if (scrollY > 1) {
        for (const section of sections) {
          if (section.getBoundingClientRect().top > readingLine) break;
          current = section;
        }
      }
      setActive(current.id);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    if (main) observer.observe(main);
    update();
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useLayoutEffect(() => {
    const menu = navigation.current;
    const link = menu.querySelector('[aria-current="location"]');
    if (!link) return;

    const positionUnderline = () => {
      menu.style.setProperty("--underline-x", `${link.offsetLeft}px`);
      menu.style.setProperty("--underline-width", `${link.offsetWidth}px`);
    };

    positionUnderline();
    const observer = new ResizeObserver(positionUnderline);
    observer.observe(menu);
    for (const item of menu.querySelectorAll("a")) observer.observe(item);
    return () => observer.disconnect();
  }, [active]);
  useEffect(() => () => stopSlide.current?.(), []);

  function slideToSection(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const hash = event.currentTarget.hash;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    stopSlide.current?.();
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);

    const start = window.scrollY;
    const page = document.documentElement;
    const offset = parseFloat(getComputedStyle(page).scrollPaddingTop) || 0;
    const top = start + target.getBoundingClientRect().top - offset;
    const end = Math.min(Math.max(0, top), page.scrollHeight - page.clientHeight);
    const distance = end - start;
    if (Math.abs(distance) < 1) return;

    const returningHome = target.id === "home";
    const duration = returningHome
      ? Math.min(2400, 1000 + Math.abs(distance) * .5)
      : Math.min(1450, 600 + Math.abs(distance) * .25);
    const started = performance.now();
    const listeners = new AbortController();
    let frame;

    function stop() {
      cancelAnimationFrame(frame);
      listeners.abort();
      stopSlide.current = null;
    }

    function animate(now) {
      const progress = Math.min(1, (now - started) / duration);
      const eased = returningHome
        ? 1 - (1 - progress) ** 3 * (1 + 3 * progress)
        : (1 - Math.cos(Math.PI * progress)) / 2;
      window.scrollTo({ top: start + distance * eased, behavior: "instant" });

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        stop();
        setActive(target.id);
        if (returningHome) setBadged(false);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    }

    stopSlide.current = stop;
    const options = { signal: listeners.signal, passive: true };
    window.addEventListener("wheel", stop, options);
    window.addEventListener("touchstart", stop, options);
    window.addEventListener("pointerdown", stop, options);
    window.addEventListener("popstate", stop, options);
    window.addEventListener("keydown", (keyEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", "Escape", " "].includes(keyEvent.key)) stop();
    }, options);
    frame = requestAnimationFrame(animate);
  }
  return (
    <header ref={header} className={compact ? "bar is-compact" : "bar"} role="banner">
      <a href="#home" onClick={slideToSection} className={badged ? "logo is-badged" : "logo"} aria-label="Joedre Marl Villanueva, home">JMV<span>.</span></a>

      <nav ref={navigation} aria-label="Main">
        {nav.map((n) => (
          <a key={n} onClick={slideToSection} href={`#${n.toLowerCase()}`} className={active === n.toLowerCase() ? "on" : ""} aria-current={active === n.toLowerCase() ? "location" : undefined}>{n}</a>
        ))}
      </nav>

      <div className="bar-actions">
        <a className="bar-resume" href={profile.resume} download="Joedre_Marl_Villanueva_Resume.pdf">Download resume</a>
        <button className="theme" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
        {theme === "dark"
          ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>}
        </button>
      </div>
    </header>
  );
}