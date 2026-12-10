import { useEffect, useRef } from "react";

const RADIUS = 280;
const BASE_WEIGHT = 700;
const PEAK_WEIGHT = 800;
const WEIGHT_STEP = 20;

// Letters get heavier the closer the pointer is.
export default function ProximityName({ lines }) {
  const root = useRef(null);
  const text = lines.join(" ");

  useEffect(() => {
    const enabled = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const heading = root.current;
    const hero = heading.closest("section");
    const letters = Array.from(heading.querySelectorAll(".ch"), (node) => ({
      node,
      weight: BASE_WEIGHT,
    }));
    let frame = 0;
    let x;
    let y;

    const update = () => {
      frame = 0;
      // Measure every letter before changing any font settings.
      const weights = letters.map(({ node }) => {
        const rect = node.getBoundingClientRect();
        const distance = Math.hypot(x - rect.left - rect.width / 2, y - rect.top - rect.height / 2);
        const weight = BASE_WEIGHT + (PEAK_WEIGHT - BASE_WEIGHT) * Math.max(0, 1 - distance / RADIUS);
        return Math.round(weight / WEIGHT_STEP) * WEIGHT_STEP;
      });

      letters.forEach((letter, index) => {
        const weight = weights[index];
        if (letter.weight === weight) return;
        letter.node.style.fontVariationSettings = weight === BASE_WEIGHT ? "" : `"wght" ${weight}`;
        letter.weight = weight;
      });
    };

    const move = (event) => {
      if (!enabled.matches || event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const letter of letters) {
        if (letter.weight === BASE_WEIGHT) continue;
        letter.node.style.fontVariationSettings = "";
        letter.weight = BASE_WEIGHT;
      }
    };

    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", reset);
    enabled.addEventListener("change", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      enabled.removeEventListener("change", reset);
      reset();
    };
  }, [text]);

  return (
    <h1 ref={root} aria-label={text} className="name">
      {lines.map((line) => (
        <span key={line} className="line" aria-hidden="true">
          {[...line].map((char, index) => <span key={index} className="ch">{char === " " ? "\u00A0" : char}</span>)}
        </span>
      ))}
    </h1>
  );
}
