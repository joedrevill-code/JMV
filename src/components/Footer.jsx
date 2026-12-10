import { nav, profile, socials } from "../data.js";

const I = ({ children }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const mail = <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>;
const pin = <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>;
const github = <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />;
const linkedin = <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>;
const file = <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M12 11v6m0 0-2.5-2.5M12 17l2.5-2.5" /></>;
const up = <path d="M12 19V5m0 0-6 6m6-6 6 6" />;

export default function Footer() {
  const links = [
    socials.github && { label: "GitHub", href: socials.github, icon: github },
    socials.linkedin && { label: "LinkedIn", href: socials.linkedin, icon: linkedin },
  ].filter(Boolean);

  return (
    <footer className="ft" aria-label="Site footer">
      <div className="ft-in">
        <div className="ft-grid">
          <div className="ft-brand">
            <div className="ft-identity">
              <a href="#home" className="ft-mark" aria-label="Back to home">
                <span aria-hidden="true">JMV<span>.</span></span>
              </a>
              <p className="ft-name">{profile.fullName}</p>
            </div>
            <p className="ft-bio">AI-assisted developer. I build mobile and web apps with Flutter, Next.js and Firebase.</p>
            <a className="ft-resume" href={profile.resume} download="Joedre_Marl_Villanueva_Resume.pdf"><I>{file}</I>Download resume</a>
          </div>

          <nav className="ft-col" aria-label="Footer pages">
            <h2>Pages</h2>
            {nav.map((page) => <a key={page} href={`#${page.toLowerCase()}`}>{page}</a>)}
          </nav>

          {links.length > 0 && (
            <div className="ft-col">
              <h2>Connect</h2>
              {links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
              ))}
            </div>
          )}

          <div className="ft-col ft-contact">
            <h2>Contact</h2>
            <a className="ft-row" href={`mailto:${profile.email}`}><I>{mail}</I>{profile.email}</a>
            <p className="ft-row"><I>{pin}</I>{profile.location}</p>
          </div>
        </div>

        <p className="ft-watermark" aria-hidden="true">{profile.fullName}</p>

        <div className="ft-bottom">
          <p>© {new Date().getFullYear()} {profile.fullName}. Built with React.</p>
          <div className="ft-actions">
            <a href={`mailto:${profile.email}`} aria-label="Email"><I>{mail}</I></a>
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}><I>{link.icon}</I></a>
            ))}
            <a href={profile.resume} download="Joedre_Marl_Villanueva_Resume.pdf" aria-label="Download resume"><I>{file}</I></a>
            <a href="#home" aria-label="Back to top"><I>{up}</I></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

