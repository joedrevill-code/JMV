import InteractiveImage from "./InteractiveImage.jsx";
import { useRef, useState } from "react";
import { profile, socials } from "../data.js";
import ProximityName from "./ProximityName.jsx";

const portrait = `${import.meta.env.BASE_URL}profile.png`;
const alternatePortrait = `${import.meta.env.BASE_URL}profile2.png`;

export default function Hero() {
  const [page, setPage] = useState(0);
  const touchStart = useRef(null);
  const swiped = useRef(false);

  function showPage(next) {
    if (next === page) return;
    window.dispatchEvent(new CustomEvent("portfolio:visual-transition", { detail: 620 }));
    setPage(next);
  }

  function startSwipe(event) {
    swiped.current = false;
    touchStart.current = event.pointerType === "touch" ? { x: event.clientX, y: event.clientY } : null;
  }

  function finishSwipe(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 32 || Math.abs(dx) <= Math.abs(dy)) return;

    swiped.current = true;
    showPage(dx < 0 ? 1 : 0);
  }

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <ProximityName lines={["Joedre Marl", "Villanueva"]} />
        <p className="role">{profile.role}</p>
        <p className="tagline">{profile.tagline}</p>
        <div className="actions">
          <a className="btn" href="#projects">Try the app previews</a>
          <a className="btn alt" href={profile.resume} download="Joedre_Marl_Villanueva_Resume.pdf">Download resume</a>
        </div>
        <a className="hero-social" href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
      <figure className="photo">
        <InteractiveImage>
          <button className="photo-btn" data-page={page} type="button"
            aria-label={`Change photo of ${profile.fullName}, portrait ${page + 1} of 2`}
            onPointerDown={startSwipe} onPointerUp={finishSwipe} onPointerCancel={() => { touchStart.current = null; }}
            onClick={() => {
              if (!swiped.current) showPage(1 - page);
              swiped.current = false;
            }}>
            <span className="photo-display" aria-hidden="true">
              <span className="photo-pages">
                <img src={portrait} alt="" width="615" height="922" draggable="false" />
                <img src={alternatePortrait} alt="" width="615" height="922" draggable="false" decoding="async" />
              </span>
              <span className="photo-indicator"><i /><i /></span>
            </span>
          </button>
        </InteractiveImage>
        <span className="portrait-chibis" aria-hidden="true" style={{ "--chibi-artwork": `url("${import.meta.env.BASE_URL}portrait-chibis.png")` }}>
          <span className="portrait-chibi portrait-chibi-midnight" />
          <span className="portrait-chibi portrait-chibi-lilac" />
          <span className="portrait-chibi portrait-chibi-coral" />
        </span>
      </figure>
    </section>
  );
}

