import { profile } from "../data.js";
import Experience from "./Experience.jsx";
import Certifications from "./Certifications.jsx";

const facts = [
  ["Studying", "BS Information Technology, Samar State University (2023 – Present)"],
  ["Honors", "Dean’s Lister, 2025 and 2026"],
  ["Based in", profile.location],
  ["Focus", "Software development, mobile apps, database management and AI"],
];

export default function About() {
  return (
    <section id="about" className="section">
      <h2>About</h2>
      <div className="about">
        <p className="lead">{profile.about}</p>
        <dl className="facts">
          {facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </div>
      <Experience />
      <Certifications />
    </section>
  );
}