import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { skills } from "../data.js";

const availableSkills = new Set(skills.flatMap(({ items }) => items));
const featuredSkills = [
  { group: "Frontend", items: ["JavaScript", "Next.js", "Tailwind CSS"] },
  { group: "Backend & databases", items: ["Node.js", "PHP", "Firebase", "MySQL"] },
  { group: "Mobile & tools", items: ["Flutter", "Dart", "Figma"] },
].map(({ group, items }) => ({ group, items: items.filter((item) => availableSkills.has(item)) }));

const marks = {
  JavaScript: ["JS", "#f4d347"],
  "Next.js": ["N", "#e5edf7"],
  "Tailwind CSS": ["≈", "#64dff3"],
  "Node.js": ["JS", "#8ed375"],
  PHP: ["php", "#b4a9fe"],
  Firebase: ["F", "#ffcf6e"],
  MySQL: ["SQL", "#79bdd8"],
  Flutter: ["F", "#72d8ff"],
  Dart: ["D", "#83cef5"],
  Figma: ["Fi", "#d0b7ff"],
  C: ["C", "#9ebfff"],
  Python: ["Py", "#f4d275"],
  Cloudinary: ["Cl", "#91b9ff"],
  "Microsoft Excel": ["X", "#88d9ad"],
};

function SkillGroup({ group, items }) {
  const bounds = useRef(null);
  const reduceMotion = useReducedMotion();

  return (
    <div className="tech-group">
      <h3>{group}</h3>
      <ul className="tech-chips" ref={bounds}>
        {items.map((item) => {
          const mark = marks[item];
          return (
            <motion.li key={item} className="pin tech-chip" drag dragConstraints={bounds}
              dragElastic={.17} dragSnapToOrigin dragMomentum={false}
              whileDrag={reduceMotion ? undefined : { scale: 1.04, zIndex: 1 }}>
              <span className={`tech-mark${mark ? " has-mark" : ""}`} aria-hidden="true"
                style={mark ? { "--mark-color": mark[1] } : undefined}>{mark?.[0]}</span>
              {item}
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Skills() {
  const dialog = useRef(null);
  const backdropPress = useRef(false);

  return (
    <section id="skills" className="section" aria-labelledby="tech-stack-title">
      <h2 id="tech-stack-title">Tech stack</h2>
      <div className="tech-summary">
        {featuredSkills.map((group) => <SkillGroup key={group.group} {...group} />)}
      </div>
      <button type="button" className="tech-open" onClick={() => dialog.current.showModal()}>
        View full tech stack <span aria-hidden="true">→</span>
      </button>

      <dialog ref={dialog} className="tech-dialog" aria-labelledby="tech-dialog-title"
        onPointerDown={(event) => { backdropPress.current = event.target === event.currentTarget; }}
        onClick={(event) => {
          if (backdropPress.current && event.target === event.currentTarget) event.currentTarget.close();
          backdropPress.current = false;
        }}>
        <div className="tech-dialog-panel">
          <header className="tech-dialog-header">
            <h2 id="tech-dialog-title">Tech stack</h2>
            <button type="button" className="tech-close" aria-label="Close tech stack"
              onClick={() => dialog.current.close()} autoFocus>×</button>
          </header>
          <div className="tech-dialog-grid">
            {skills.map((group) => <SkillGroup key={group.group} {...group} />)}
          </div>
        </div>
      </dialog>
    </section>
  );
}

