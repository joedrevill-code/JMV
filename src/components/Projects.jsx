import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useProjects from "../hooks/useProjects.js";
import { demos } from "./Demos.jsx";

export default function Projects() {
  const { items } = useProjects();
  const [sel, setSel] = useState(0);
  const cur = items[sel] || items[0];
  const Demo = demos[cur.title];
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <p className="hint">Choose a project and use its preview on the phone.</p>
      <div className="proj">
        <div className="rows">
          {items.map((p, i) => (
            <div key={p.title} className={`prow ${sel === i ? "on" : ""}`}>
              <button onClick={() => setSel(i)} aria-pressed={sel === i}>
                <span>{p.title}</span><small>{p.type}, {p.year}</small>
              </button>
              <AnimatePresence initial={false}>
                {sel === i && (
                  <motion.div className="pbody" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}>
                    <p>{p.desc}</p>
                    <div className="chips">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <div className="phone" aria-label={`${cur.title} preview`}>
          <span className="notch" />
          <div className="screen" key={cur.title}>
            {Demo ? <Demo /> : <p className="d-note pad">No preview for this project yet.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
