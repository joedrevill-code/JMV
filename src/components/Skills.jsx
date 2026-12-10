import { useRef } from "react";
import { motion } from "framer-motion";
import { skills } from "../data.js";

export default function Skills() {
  const box = useRef(null);
  let n = 0;
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <p className="hint">Pick them up and move them around.</p>
      <div className="pins" ref={box}>
        {skills.map((g, gi) =>
          g.items.map((t) => {
            const i = n++;
            return (
              <motion.span key={g.group + t} className={`pin g${gi}`} drag dragConstraints={box} dragElastic={0.25}
                dragMomentum whileDrag={{ scale: 1.12, zIndex: 5, cursor: "grabbing" }} style={{ rotate: ((i * 37) % 9) - 4 }}>
                {t}
              </motion.span>
            );
          })
        )}
      </div>
      <ul className="legend">
        {skills.map((g, gi) => <li key={g.group}><i className={`g${gi}`} />{g.group}</li>)}
      </ul>
    </section>
  );
}
