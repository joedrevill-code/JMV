import { profile } from "../data.js";

const facts = [
  ["Studying", "BS Information Technology, Samar State University (2023 – Present)"],
  ["Honors", "Dean’s Lister, 2025 and 2026"],
  ["Based in", profile.location],
  ["Focus", "Software development, mobile apps, database management and AI"],
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <figure className="about-portrait">
        <img src={`${import.meta.env.BASE_URL}profile2.png`} alt={profile.fullName} width="615" height="922" loading="lazy" />
      </figure>
      <div>
        <h2 id="about-title">About</h2>
        <p className="lead">{profile.about}</p>
        <dl className="facts">
          {facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </div>
    </section>
  );
}