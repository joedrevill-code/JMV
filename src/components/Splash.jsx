import { useEffect, useState } from "react";
import { profile } from "../data.js";

const LOAD_DURATION = 5150;
const EXIT_DURATION = 850;
const words = ["Imagine.", "Code.", "Create."];

export default function Splash({ onPhaseChange }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const portrait = new Image();
    portrait.src = `${import.meta.env.BASE_URL}profile.png`;

    let frame;
    let exitTimer;
    const start = performance.now();

    function tick(now) {
      const elapsed = Math.min(1, (now - start) / LOAD_DURATION);
      setProgress(Math.floor((1 - (1 - elapsed) ** 2.35) * 100));

      if (elapsed < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        onPhaseChange("revealing");
        exitTimer = setTimeout(() => onPhaseChange("entered"), EXIT_DURATION);
      }
    }

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(exitTimer);
    };
  }, [onPhaseChange]);

  return (
    <div className={`portfolio-splash${leaving ? " is-leaving" : ""}`} role="region" aria-label="Portfolio loading screen"
      style={{ "--splash-exit": `${EXIT_DURATION}ms`, "--word-time": `${LOAD_DURATION / words.length}ms` }}>
      <div className="splash-header">
        <span>{profile.fullName}</span>
        <span>Portfolio</span>
      </div>
      <div className="splash-words" aria-hidden="true">
        {words.map((word, index) => <span key={word} style={{ "--word-index": index }}>{word}</span>)}
      </div>
      <div className="splash-progress">
        <div className="splash-progress-meta">
          <span role="status">Loading portfolio</span>
          <span className="splash-count" aria-hidden="true">{String(progress).padStart(3, "0")}</span>
        </div>
        <div className="splash-track" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>
    </div>
  );
}

