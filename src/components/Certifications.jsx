import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { certs } from "../data.js";

const slideDuration = .56;
const slideTransition = { duration: slideDuration, ease: [.45, 0, .2, 1] };

function certificateUrl(image) {
  return `${import.meta.env.BASE_URL}${image.replace(/^\//, "")}`;
}

export default function Certifications() {
  const [{ position, direction }, setSlide] = useState({ position: 0, direction: 1 });
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const [broken, setBroken] = useState({});
  const carousel = useRef(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const reduceMotion = useReducedMotion();
  const index = (position % certs.length + certs.length) % certs.length;
  const certificate = certs[index];
  const imageSource = (item) => item.img && !broken[item.img] && certificateUrl(item.img);
  const imageUrl = imageSource(certificate);
  const variants = {
    enter: (step) => ({ x: `${step * 100}%` }),
    center: { x: "0%" },
    exit: (step) => ({ x: `${step * -100}%` }),
  };
  const visibleSlides = [-2, -1, 0, 1, 2].map((step) => {
    const key = position + step;
    return { key, step, item: certs[(key % certs.length + certs.length) % certs.length] };
  });
  const rotating = playing && !reduceMotion && !hovered && !focused && !open;

  const move = useCallback((step) => {
    window.dispatchEvent(new CustomEvent("portfolio:visual-transition", { detail: slideDuration * 1000 }));
    setSlide(({ position }) => ({ position: position + step, direction: step }));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      for (const item of certs) {
        if (!item.img) continue;
        const image = new Image();
        image.src = certificateUrl(item.img);
        image.decode().catch(() => {});
      }
    }, { rootMargin: "240px" });
    observer.observe(carousel.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(() => move(1), 4500);
    return () => clearInterval(timer);
  }, [rotating, move]);
  function handleArrow(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function markBroken(item = certificate) {
    setBroken((current) => ({ ...current, [item.img]: true }));
  }

  return (
    <section id="certifications" className="section" aria-labelledby="certifications-title">
      <h2 id="certifications-title">Certifications</h2>
      <div ref={carousel} className="cert-carousel" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocus={(event) => setFocused(!event.target.matches(".cert-playback"))}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        onKeyDown={handleArrow}>
        <div className="cert-stage">
          {visibleSlides.map(({ key, step, item }) => {
            const current = step === 0;
            const parked = Math.abs(step) > 1;
            const src = imageSource(item);

            return (
              <button
                key={key}
                type="button"
                className={current ? "cert" : "cert-neighbor"}
                data-slot={step}
                ref={current ? trigger : undefined}
                aria-label={current ? `Enlarge ${item.title}` : `${step < 0 ? "Previous" : "Next"}: ${item.title}`}
                aria-hidden={parked || undefined}
                disabled={parked || (current && !src)}
                onClick={() => {
                  if (current) {
                    dialog.current.showModal();
                    setOpen(true);
                  } else {
                    move(step);
                  }
                }}>
                {src && (
                  <span className="cert-preview">
                    <img src={src} alt="" loading="lazy" decoding="async" onError={() => markBroken(item)} />
                  </span>
                )}
                <span className="cert-details">
                  {current ? (
                    <>
                      <strong>{item.title}</strong>
                      <span>{[item.by, item.date].filter(Boolean).join(", ")}</span>
                    </>
                  ) : (
                    <>
                      <strong>{step < 0 ? "← Previous" : "Next →"}</strong>
                      <span>{item.title}</span>
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <div className="cert-controls">
          <span aria-live={rotating ? "off" : "polite"}>{index + 1} / {certs.length}</span>
          {!reduceMotion && (
            <button type="button" className="mini cert-playback" onClick={() => setPlaying((current) => !current)}>
              {playing ? "Pause" : "Play"}
            </button>
          )}
        </div>
      </div>

      <dialog ref={dialog} className="project-gallery-dialog cert-dialog" aria-label="Certificate gallery"
        onClose={() => { setOpen(false); trigger.current?.focus(); }} onKeyDown={handleArrow}>
        {open && (
          <>
            <button type="button" className="lb-close" aria-label="Close gallery" autoFocus
              onClick={() => dialog.current.close()}>×</button>
            {imageUrl && (
              <div className="cert-dialog-slide">
                <AnimatePresence initial={false} custom={direction}>
                  <motion.img key={imageUrl} src={imageUrl} alt={certificate.title} onError={() => markBroken()}
                    custom={direction} variants={variants} initial="enter" animate="center" exit="exit"
                    transition={slideTransition} />
                </AnimatePresence>
              </div>
            )}
            <p className="cert-caption" aria-live="polite">{certificate.title}</p>
            <div className="project-gallery-nav">
              <button type="button" className="mini" onClick={() => move(-1)}>Previous</button>
              <span aria-live={rotating ? "off" : "polite"}>{index + 1} / {certs.length}</span>
              <button type="button" className="mini" onClick={() => move(1)}>Next</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

