import { profile } from "../data.js";

const Icon = ({ d }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="contact">
        <div className="contact-text">
          <h2 className="contact-title">Let’s build<br />something together.</h2>

          <div className="divider" aria-hidden="true"><i /><span /><i /></div>

          <p className="contact-tag">Have an idea or a project in mind? Send me an email.</p>
          <p className="contact-copy">
            I’m a BSIT student who builds mobile and web apps with AI-assisted development.
            If you have a project or an opportunity, I’d like to hear about it.
          </p>

          <ul className="contact-list">
            <li>
              <Icon d={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>} />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <Icon d={<><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>} />
              <span>{profile.location}</span>
            </li>
          </ul>
        </div>

        <figure className="arch">
          <img src="/profile2.png" alt={profile.fullName} />
        </figure>
      </div>
    </section>
  );
}