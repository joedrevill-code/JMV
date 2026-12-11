import { useEffect, useRef } from "react";

const GAP = 41;
const MAX_CANVAS_PIXELS = 1600000;
const MAX_STARS = 650;
const FRAME_INTERVAL = 1000 / 30;
const SHOOTING_STAR_CHANCE = .5;
const CHIBI_CHASE_CHANCE = .6;
const CHIBI_CHASE_INTERVAL = 5000;
const RIPPLE_DURATION = 1000;
const RING_INTERVAL = 115;
const RING_COUNT = 3;
const R = 180;    // how far the pointer's effect reaches
const PUSH = 34;  // how far dots move away from the pointer


export default function BackgroundFX() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, dot, ringColor, raf = 0, want = 0, lvl = 0, ripples = [], stars = [], lastDraw = 0, pauseDrawingUntil = 0;
    const target = { x: -999, y: -999 }, cur = { x: -999, y: -999 };

    const readColor = () => {
      const palette = getComputedStyle(document.documentElement);
      dot = palette.getPropertyValue("--dots").trim() || "#999";
      ringColor = palette.getPropertyValue("--blue").trim() || dot;
    };
    const size = () => {

      w = innerWidth; h = innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 1.35, Math.sqrt(MAX_CANVAS_PIXELS / (w * h)));
      const gap = Math.max(GAP, Math.sqrt(w * h / MAX_STARS));
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = [];
      for (let row = 0; row < h + gap; row += gap) {
        for (let column = 0; column < w + gap; column += gap) {
          const phase = Math.random() * Math.PI * 2;
          stars.push({
            x: column + Math.random() * gap,
            y: row + Math.random() * gap,
            size: .5 + Math.random() * .95,
            sine: Math.sin(phase),
            cosine: Math.cos(phase),
          });
        }
      }
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = dot;
      ctx.beginPath();
      const drift = reduce ? 10 : 22;
      const xSine = Math.sin(now / 1000) * drift;
      const xCosine = Math.cos(now / 1000) * drift;
      const ySine = Math.sin(now / 1450) * drift * .75;
      const yCosine = Math.cos(now / 1450) * drift * .75;
      const wavefronts = [];
      for (const ripple of ripples) {
        const age = (now - ripple.t) / RIPPLE_DURATION;
        if (age >= 1) continue;
        const radius = 8 + age * 250;
        wavefronts.push({
          x: ripple.x,
          y: ripple.y,
          radius,
          inner: Math.max(0, radius - 90) ** 2,
          outer: (radius + 90) ** 2,
          strength: (1 - age) * 18,
        });
      }
      for (const star of stars) {
        const x = star.x + xSine * star.cosine + xCosine * star.sine;
        const y = star.y + yCosine * star.cosine - ySine * star.sine;
        const size = star.size;
        const dx = x - cur.x;
        const dy = y - cur.y;
        const distanceSquared = dx * dx + dy * dy;
        let ox = 0;
        let oy = 0;
        let radius = size;

        if (lvl > 0 && distanceSquared < R * R) {
          const distance = Math.sqrt(distanceSquared) || 1;
          const t = 1 - distance / R;
          const influence = t * t * (3 - 2 * t) * lvl;
          const offset = influence * PUSH / distance;
          ox = dx * offset;
          oy = dy * offset;
          radius += influence * 1.4;
        }

        for (const wave of wavefronts) {
          const rx = x - wave.x;
          const ry = y - wave.y;
          const distanceSquared = rx * rx + ry * ry;
          if (distanceSquared < wave.inner || distanceSquared > wave.outer) continue;
          const distance = Math.sqrt(distanceSquared) || 1;
          const offset = Math.exp(-(((distance - wave.radius) / 40) ** 2)) * wave.strength / distance;
          ox += rx * offset;
          oy += ry * offset;
        }
        ctx.moveTo(x + ox + radius, y + oy);
        ctx.arc(x + ox, y + oy, radius, 0, Math.PI * 2);
      }
      ctx.fill();

      ctx.save();
      ctx.strokeStyle = ringColor;
      for (const ripple of ripples) {
        for (let ring = 0; ring < RING_COUNT; ring++) {
          const progress = (now - ripple.t - ring * RING_INTERVAL) / RIPPLE_DURATION;
          if (progress < 0 || progress >= 1) continue;

          ctx.globalAlpha = .9 * (1 - progress) * (1 - ring * .16);
          ctx.lineWidth = 3 - progress * 1.5;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, 8 + progress * 250, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const elapsed = now - lastDraw;
      if (now < pauseDrawingUntil) return;
      if (elapsed < FRAME_INTERVAL) return;
      lastDraw = now - elapsed % FRAME_INTERVAL;

      cur.x += (target.x - cur.x) * .32;
      cur.y += (target.y - cur.y) * .32;
      lvl += (want - lvl) * .23;
      ripples = ripples.filter((r) => now - r.t < RIPPLE_DURATION + (RING_COUNT - 1) * RING_INTERVAL);
      draw(now);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    readColor(); size(); draw(performance.now()); kick();
    const prioritizeSlide = (event) => {
      pauseDrawingUntil = performance.now() + event.detail;
    };
    window.addEventListener("portfolio:visual-transition", prioritizeSlide);
    const onResize = () => { size(); draw(performance.now()); };
    window.addEventListener("resize", onResize);
    const mo = new MutationObserver(() => { readColor(); reduce ? draw(performance.now()) : kick(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const moveWithoutInertia = (event) => {
      if (event.pointerType === "touch") return;
      cur.x = target.x = event.clientX;
      cur.y = target.y = event.clientY;
      want = lvl = 1;
    };
    const clearPointer = () => {
      want = lvl = 0;
    };
    const rippleAtPointer = (event) => {
      if (event.button !== 0 || event.target.closest?.("a, button, input, textarea, select, dialog, .pin, .bar, .ft")) return;
      ripples.push({ x: event.clientX, y: event.clientY, t: performance.now() });
      if (ripples.length > 8) ripples.shift();
    };
    window.addEventListener("pointerdown", rippleAtPointer, { passive: true });
    let off = () => {};
    if (reduce) {
      window.addEventListener("pointermove", moveWithoutInertia, { passive: true });
      document.documentElement.addEventListener("mouseleave", clearPointer);
      off = () => {
        window.removeEventListener("pointermove", moveWithoutInertia);
        document.documentElement.removeEventListener("mouseleave", clearPointer);
      };
    }
    if (!reduce) {
      const move = (e) => {
        if (cur.x < -500) { cur.x = e.clientX; cur.y = e.clientY; }
        target.x = e.clientX; target.y = e.clientY; want = 1; kick();
      };
      const up = (e) => { if (e.pointerType !== "mouse") { want = 0; kick(); } };
      const leave = () => { want = 0; kick(); };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
      document.documentElement.addEventListener("mouseleave", leave);
      off = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        document.documentElement.removeEventListener("mouseleave", leave);
      };
    }
    return () => { off(); window.removeEventListener("portfolio:visual-transition", prioritizeSlide); window.removeEventListener("pointerdown", rippleAtPointer); mo.disconnect(); window.removeEventListener("resize", onResize); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="site-background" aria-hidden="true">
      <div className="background-glow" />
      <canvas ref={ref} className="bg-fx" />
      <ShootingStars />
      <BackgroundChibis />
    </div>
  );
}

function ShootingStars() {
  const trail = useRef(null);

  useEffect(() => {
    const node = trail.current;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let animation;
    let timer;
    let visible = false;
    let firstPass = true;

    function stop() {
      clearTimeout(timer);
      animation?.cancel();
    }

    function shoot() {
      const { clientWidth: width, clientHeight: height } = node.parentElement;
      const angle = Math.random() * Math.PI * 2;
      const rotation = angle * 180 / Math.PI;
      const distance = Math.min(width * .42, height * .5, preference.matches ? 180 : 470);
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const length = 90 + Math.random() * 45;
      const startX = width * (.12 + Math.random() * .76) - dx / 2;
      const startY = height * (.23 + Math.random() * .58) - dy / 2;
      node.style.width = `${length}px`;
      node.style.left = `${startX - length / 2}px`;
      node.style.top = `${startY}px`;

      animation = node.animate([
        { transform: `translate(0, 0) rotate(${rotation}deg)`, opacity: 0 },
        { opacity: 1, offset: .18 },
        { opacity: .92, offset: .65 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${rotation}deg)`, opacity: 0 },
      ], { duration: 1350 + Math.random() * 450, easing: "cubic-bezier(.2,.5,.6,1)" });
    }

    function checkForShootingStar() {
      if (!visible || document.hidden) return;
      if (firstPass || Math.random() < SHOOTING_STAR_CHANCE) shoot();
      firstPass = false;
      timer = setTimeout(checkForShootingStar, 2400 + Math.random() * 2600);
    }

    function sync() {
      stop();
      if (visible && !document.hidden) timer = setTimeout(checkForShootingStar, firstPass ? 1000 : 2400);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node.parentElement);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      stop();
      observer.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <span ref={trail} className="shooting-star" aria-hidden="true" />;
}

function BackgroundChibis() {
  const group = useRef(null);

  useEffect(() => {
    const node = group.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let run;
    let firstPass = true;

    function pause() {
      clearInterval(timer);
      if (run) {
        run.onfinish = null;
        run.cancel();
        run = null;
      }
      node.hidden = true;
    }

    function checkForChase() {
      if (document.hidden) return;
      if (Math.random() < CHIBI_CHASE_CHANCE) sendChibis();
    }
    function sendChibis() {
      if (document.hidden) return;

      const { clientWidth: width, clientHeight: height } = node.parentElement;
      const direction = Math.random() < .5 ? -1 : 1;
      const gentle = reducedMotion.matches;
      const navbarHeight = document.querySelector(".bar")?.getBoundingClientRect().height ?? 62;
      const startOffset = gentle ? Math.min(width * .14, 95) : firstPass ? -35 : -240;
      const start = direction > 0 ? startOffset : width - startOffset;
      const end = gentle
        ? start + direction * Math.min(width * .34, 280)
        : direction > 0 ? width + 240 : -240;
      const lane = firstPass
        ? navbarHeight + 14 + Math.random() * 20
        : Math.min(height - 85, navbarHeight + 15 + Math.random() * height * .58);
      const bend = gentle ? 0 : (Math.random() - .5) * Math.min(72, height * .12);
      const pose = (x, y) => `translate3d(${x}px, ${y}px, 0) scaleX(${direction})`;

      firstPass = false;
      node.hidden = false;
      run = node.animate([
        { transform: pose(start, lane), opacity: 0 },
        { opacity: 1, offset: .09 },
        { transform: pose((start + end) / 2, lane + bend), opacity: 1 },
        { opacity: 1, offset: .83 },
        { transform: pose(end, lane - bend / 2), opacity: 0 },
      ], {
        duration: gentle ? 4200 : 3800 + Math.random() * 650,
        easing: "linear",
      });

      run.onfinish = () => {
        run = null;
        node.hidden = true;
      };
    }

    function schedule() {
      pause();
      if (!document.hidden) {
        timer = setInterval(checkForChase, CHIBI_CHASE_INTERVAL);
      }
    }

    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      pause();
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return (
    <div className="background-chibi-chase" ref={group} hidden
      style={{ "--chibi-artwork": `url("${import.meta.env.BASE_URL}portrait-chibis-run.png")` }}>
      <span className="background-chibi background-chibi-chaser" />
      <span className="background-chibi background-chibi-runner" />
      <span className="background-chibi background-chibi-lead" />
    </div>
  );
}

