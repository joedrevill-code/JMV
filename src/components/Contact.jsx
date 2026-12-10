import { profile, socials } from "../data.js";

const Icon = ({ children }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const arrow = <path d="M7 17 17 7M8 7h9v9" />;

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="contact">
        <div className="contact-text">
          <p className="contact-label">Get in touch</p>
          <h2 id="contact-title" className="contact-title">
            Let’s build <span>something together.</span>
          </h2>
          <p className="contact-copy">
            I’m a BSIT student who builds mobile and web apps with AI-assisted development.
            If you have a project or an opportunity, I’d like to hear about it.
          </p>

        </div>
        <div>
          <div className="contact-actions">
            <a className="contact-action contact-email"
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
              target="_blank" rel="noopener noreferrer">
              <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>
              <span><strong>Email me</strong><small>{profile.email}</small></span>
            </a>
            <a className="contact-action contact-social" href={socials.linkedin} target="_blank" rel="noopener noreferrer">
              <strong>LinkedIn</strong>
              <Icon>{arrow}</Icon>
            </a>
          </div>

          <p className="contact-location">
            <Icon><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Icon>
            {profile.location}
          </p>
        </div>
      </div>
    </section>
  );
}
