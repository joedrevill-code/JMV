import { useEffect, useRef, useState } from "react";
import { profile } from "../data.js";
import ProximityName from "./ProximityName.jsx";
import AICursor from "./AICursor.jsx";

export default function Hero() {
  const ref = useRef(null);
  const [alt, setAlt] = useState(false);
useEffect(() => { new Image().src = "/profile2.png"; }, []); // preload so the swap is instant
  return (
    <section id="home" className="hero" ref={ref}>
      <AICursor targetRef={ref} />
      <div className="hero-text">
        <ProximityName lines={["Joedre Marl", "Villanueva"]} />
        <p className="role">
          <span className="sel">
            {profile.role}
            {["tl", "tr", "bl", "br"].map((c) => <i key={c} className={`h ${c}`} />)}
          </span>
        </p>
        <p className="tagline">{profile.tagline}</p>
        <div className="actions">
          <a className="btn" href={profile.resume} download="Joedre_Marl_Villanueva_Resume.pdf">Download resume</a>
          <a className="btn alt" href="#projects">Try the app previews</a>
        </div>
      </div>
      <figure className="photo">
  <button className="photo-btn" onClick={() => setAlt(!alt)} aria-label="Change photo">
    <img src={alt ? "/profile2.png" : "/profile.png"} alt={profile.fullName} />
  </button>
</figure>
    </section>
  );
}
