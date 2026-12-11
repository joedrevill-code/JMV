import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { galleryItems } from "../data.js";

const slideDuration = .56;
const slideTransition = { duration: slideDuration, ease: [.45, 0, .2, 1] };

function galleryImageUrl(image) {
  return `${import.meta.env.BASE_URL}${image.replace(/^\//, "")}`;
}

export default function Gallery() {
  const [{ position, direction }, setSlide] = useState({ position: 0, direction: 1 });
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [broken, setBroken] = useState({});
  const carousel = useRef(null);
  const dialog = useRef(null);
  const backdropPress = useRef(false);
  const trigger = useRef(null);
  const index = (position % galleryItems.length + galleryItems.length) % galleryItems.length;
  const selectedItem = galleryItems[index];
  const imageSource = (item) => item.img && !broken[item.img] && galleryImageUrl(item.img);
  const imageUrl = imageSource(selectedItem);
  const variants = {
    enter: (step) => ({ x: `${step * 100}%` }),
    center: { x: "0%" },
    exit: (step) => ({ x: `${step * -100}%` }),
  };
  const visibleSlides = [-2, -1, 0, 1, 2].map((step) => {
    const key = position + step;
    return { key, step, item: galleryItems[(key % galleryItems.length + galleryItems.length) % galleryItems.length] };
  });
  const rotating = visible && !open;

  const move = useCallback((step) => {
    window.dispatchEvent(new CustomEvent("portfolio:visual-transition", { detail: slideDuration * 1000 }));
    setSlide(({ position }) => ({ position: position + step, direction: step }));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      for (const item of galleryItems) {
        if (!item.img) continue;
        const image = new Image();
        image.src = galleryImageUrl(item.img);
        image.decode().catch(() => {});
      }
    }, { rootMargin: "240px" });
    observer.observe(carousel.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(carousel.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(() => move(1), 3000);
    return () => clearInterval(timer);
  }, [rotating, move]);
  function handleArrow(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function markBroken(item = selectedItem) {
    setBroken((current) => ({ ...current, [item.img]: true }));
  }

  return (
    <section id="gallery" className="section" aria-labelledby="gallery-title">
      <h2 id="gallery-title">Gallery</h2>
      <div ref={carousel} className="cert-carousel"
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
          <span aria-live={rotating ? "off" : "polite"}>{index + 1} / {galleryItems.length}</span>
        </div>
      </div>

      <dialog ref={dialog} className="project-gallery-dialog cert-dialog" aria-label="Gallery image viewer"
        aria-describedby="gallery-close-hint"
        onClose={() => { setOpen(false); backdropPress.current = false; trigger.current?.focus(); }}
        onPointerDown={(event) => { backdropPress.current = event.target === event.currentTarget; }}
        onClick={(event) => {
          if (backdropPress.current && event.target === event.currentTarget) event.currentTarget.close();
          backdropPress.current = false;
        }}
        onKeyDown={handleArrow}>
        {open && (
          <div className="gallery-viewer-panel">
            {imageUrl && (
              <div className={`cert-dialog-slide${selectedItem.portrait ? " is-portrait" : ""}`}>
                <AnimatePresence initial={false} custom={direction}>
                  <motion.img key={imageUrl} src={imageUrl} alt={selectedItem.title} onError={() => markBroken()}
                    custom={direction} variants={variants} initial="enter" animate="center" exit="exit"
                    transition={slideTransition} />
                </AnimatePresence>
              </div>
            )}
            <p className="cert-caption" aria-live="polite">{selectedItem.title}</p>
            <div className="project-gallery-nav">
              <button type="button" className="mini" onClick={() => move(-1)} autoFocus>Previous</button>
              <span aria-live={rotating ? "off" : "polite"}>{index + 1} / {galleryItems.length}</span>
              <button type="button" className="mini" onClick={() => move(1)}>Next</button>
            </div>
            <p id="gallery-close-hint" className="screenshot-close-hint">Click outside or press Esc to close</p>
          </div>
        )}
      </dialog>
    </section>
  );
}

