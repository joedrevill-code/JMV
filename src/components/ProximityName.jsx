import { useEffect, useRef } from "react";

// Letters get heavier the closer the pointer is: the name reacts to you.
export default function ProximityName({ lines }) {
  const root = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = root.current, hero = el.closest("section");
    const letters = () => el.querySelectorAll(".ch");
    let raf;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => letters().forEach((s) => {
        const r = s.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
        s.style.fontVariationSettings = `"wght" ${Math.round(320 + 480 * Math.max(0, 1 - d / 280))}`;
      }));
    };
    const leave = () => letters().forEach((s) => (s.style.fontVariationSettings = ""));
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);
  return (
    <h1 ref={root} aria-label={lines.join(" ")} className="name">
      {lines.map((l) => (
        <span key={l} className="line" aria-hidden="true">
          {[...l].map((c, i) => <span key={i} className="ch">{c === " " ? "\u00A0" : c}</span>)}
        </span>
      ))}
    </h1>
  );
}
