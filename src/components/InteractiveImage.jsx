import { useEffect, useRef } from "react";

export default function InteractiveImage({ children }) {
  const frame = useRef(0);
  const pointer = useRef(null);
  const preference = useRef(null);

  function reset(element) {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    pointer.current = null;
    delete element.dataset.tracking;
  }

  useEffect(() => {
    preference.current = window.matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    return () => cancelAnimationFrame(frame.current);
  }, []);

  function followPointer(event) {
    if (event.pointerType !== "mouse" || !preference.current?.matches) return;

    const element = event.currentTarget;
    pointer.current = { x: event.clientX, y: event.clientY };
    if (frame.current) return;

    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height || !pointer.current) return;

      const x = Math.max(-1, Math.min(1, (pointer.current.x - rect.left) * 2 / rect.width - 1));
      const y = Math.max(-1, Math.min(1, (pointer.current.y - rect.top) * 2 / rect.height - 1));
      const travel = 7;
      element.style.setProperty("--image-x", `${x * travel}px`);
      element.style.setProperty("--image-y", `${y * travel}px`);
      element.style.setProperty("--image-rotate-x", `${-y * 5}deg`);
      element.style.setProperty("--image-rotate-y", `${x * 5}deg`);
      element.style.setProperty("--image-light-x", `${x * rect.width * .42}px`);
      element.style.setProperty("--image-light-y", `${y * rect.height * .42}px`);
      element.dataset.tracking = "";
    });
  }

  return (
    <span className="image-motion"
      onPointerMove={followPointer}
      onPointerLeave={(event) => reset(event.currentTarget)}
      onPointerCancel={(event) => reset(event.currentTarget)}>
      <span className="image-motion-lift">
        <span className="image-motion-surface">
          {children}
          <span className="image-motion-shine" aria-hidden="true" />
        </span>
      </span>
    </span>
  );
}

