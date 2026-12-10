import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// A second cursor that trails yours: the "AI" pairing with you.
export default function AICursor({ targetRef }) {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 70, damping: 16 }), sy = useSpring(y, { stiffness: 70, damping: 16 });
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = targetRef.current;
    const move = (e) => { x.set(e.clientX + 14); y.set(e.clientY + 18); setOn(true); };
    const leave = () => setOn(false);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, [targetRef, x, y]);
  return (
    <motion.div className="ai-cursor" aria-hidden="true" style={{ x: sx, y: sy }} animate={{ opacity: on ? 1 : 0 }}>
      <svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1l15 7.5-6.2 1.9L7.4 18z" fill="var(--red)" stroke="var(--frame)" strokeWidth="1.5" strokeLinejoin="round"/></svg>
      <span>AI</span>
    </motion.div>
  );
}
