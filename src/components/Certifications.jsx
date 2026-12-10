import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { certs } from "../data.js";

export default function Certifications() {
  const [open, setOpen] = useState(null);
  const [broken, setBroken] = useState({});
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <div className="sub">
      <h3 className="sub-title">Certifications</h3>
      <div className="certs">
        {certs.map((c) => {
          const has = c.img && !broken[c.img];
          const info = (
            <>
              {has && <img src={c.img} alt={c.title} onError={() => setBroken((b) => ({ ...b, [c.img]: true }))} />}
              <h3>{c.title}</h3>
              <p className="muted">{[c.by, c.date].filter(Boolean).join(", ")}</p>
            </>
          );
          return has
            ? <button key={c.title} className="cert" onClick={() => setOpen(c)} aria-label={`View ${c.title} certificate`}>{info}</button>
            : <div key={c.title} className="cert plain">{info}</div>;
        })}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <button className="lb-close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>×</button>
            <motion.img src={open.img} alt={open.title} onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.96 }} transition={{ duration: 0.25 }} />
            <p className="lb-cap">{open.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}