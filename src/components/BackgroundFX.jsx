import { useEffect, useRef } from "react";

const GAP = 28;   // distance between dots
const R = 180;    // how far the pointer's effect reaches
const PUSH = 22;  // how far dots move away from the pointer
const RESPECT_REDUCED_MOTION = false; // set to true to freeze the dots for people who turned animations off

export default function BackgroundFX() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    const reduce = RESPECT_REDUCED_MOTION && matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, dot, raf = 0, want = 0, lvl = 0, ripples = [];
    const target = { x: -999, y: -999 }, cur = { x: -999, y: -999 };

    const readColor = () => {
      dot = getComputedStyle(document.documentElement).getPropertyValue("--dots").trim() || "#999";
    };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = dot;
      for (let y = 0; y <= h + GAP; y += GAP) {
        for (let x = 0; x <= w + GAP; x += GAP) {
          const dx = x - cur.x, dy = y - cur.y, d = Math.hypot(dx, dy) || 1;
          const t = Math.max(0, 1 - d / R), e = t * t * (3 - 2 * t) * lvl;
          let ox = (dx / d) * e * PUSH, oy = (dy / d) * e * PUSH;
          for (const r of ripples) {
            const rd = Math.hypot(x - r.x, y - r.y) || 1, a = (now - r.t) / 1100;
            const k = Math.exp(-(((rd - a * 520) / 45) ** 2)) * (1 - a) * 18;
            ox += ((x - r.x) / rd) * k; oy += ((y - r.y) / rd) * k;
          }
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, 1.3 + e * 1.4, 0, 6.2832);
          ctx.fill();
        }
      }
    };

    const tick = (now) => {
      cur.x += (target.x - cur.x) * 0.18; cur.y += (target.y - cur.y) * 0.18;
      lvl += (want - lvl) * 0.12;
      ripples = ripples.filter((r) => now - r.t < 1100);
      draw(now);
      const busy = Math.hypot(target.x - cur.x, target.y - cur.y) > 0.5 || Math.abs(want - lvl) > 0.01 || ripples.length;
      raf = busy ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    readColor(); size(); draw(performance.now());
    const onResize = () => { size(); draw(performance.now()); };
    window.addEventListener("resize", onResize);
    const mo = new MutationObserver(() => { readColor(); reduce ? draw(performance.now()) : kick(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    let off = () => {};
    if (!reduce) {
      const move = (e) => {
        if (cur.x < -500) { cur.x = e.clientX; cur.y = e.clientY; }
        target.x = e.clientX; target.y = e.clientY; want = 1; kick();
      };
      const down = (e) => { ripples.push({ x: e.clientX, y: e.clientY, t: performance.now() }); move(e); };
      const up = (e) => { if (e.pointerType !== "mouse") { want = 0; kick(); } };
      const leave = () => { want = 0; kick(); };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerdown", down);
      window.addEventListener("pointerup", up);
      document.documentElement.addEventListener("mouseleave", leave);
      off = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerdown", down);
        window.removeEventListener("pointerup", up);
        document.documentElement.removeEventListener("mouseleave", leave);
      };
    }
    return () => { off(); mo.disconnect(); window.removeEventListener("resize", onResize); cancelAnimationFrame(raf); };
  }, []);

  return <canvas ref={ref} className="bg-fx" aria-hidden="true" />;
}