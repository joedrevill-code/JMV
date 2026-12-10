import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experience } from "../data.js";

export default function Experience() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <div className="acc">
        {experience.map((e, i) => (
          <div key={e.role} className="acc-item">
            <button className="acc-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="when">{e.period}</span>
              <span><b>{e.role}</b><small>{e.org}</small></span>
              <span className={`plus ${open === i ? "x" : ""}`} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div className="acc-body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                  <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}