import { useEffect, useId, useRef, useState } from "react";
import useProjects from "../hooks/useProjects.js";
import { demos } from "./Demos.jsx";

const CLOSE_DURATION = 240;
const chatbotTitle = "SSU AI Chatbot (Capstone)";
const projectPhotos = {
  [chatbotTitle]: makePhotos("ssu-chatbot", "jpg", Array.from({ length: 6 }, (_, index) =>
    [`SSU AI Chatbot screenshot ${index + 1}`, 922, 2048])),
  "SSU Marketplace": makePhotos("ssu-marketplace", "png", [
    ["SSU Marketplace home and categories", 602, 741],
    ["SSU Marketplace latest listings", 589, 737],
    ["SSU Marketplace saved items", 590, 742],
    ["SSU Marketplace sell an item form", 592, 743],
    ["SSU Marketplace messages", 605, 746],
    ["SSU Marketplace profile and listings", 586, 745],
  ]),
  "Event Suggestion App": makePhotos("event-suggestion", "jpg", [
    ["SparkSpace profile voting history", 988, 2162],
    ["SparkSpace profile suggestions", 978, 2134],
    ["SparkSpace admin dashboard", 974, 2160],
    ["SparkSpace suggestions feed", 970, 2144],
    ["SparkSpace login screen", 974, 2148],
  ]).reverse(),
};

const chatbotAdminPhotos = makePhotos("ssu-chatbot-admin", "png", [
  ["CampusAI admin login", 1237, 584],
  ["CampusAI admin overview", 1237, 584],
  ["CampusAI admin students", 1237, 584],
  ["CampusAI admin news", 1237, 585],
  ["CampusAI admin events", 1237, 584],
  ["CampusAI admin reports", 1237, 584],
  ["CampusAI admin knowledge base", 1237, 584],
  ["CampusAI admin insights", 1236, 585],
  ["CampusAI admin settings", 1238, 584],
]);

function makePhotos(prefix, extension, entries) {
  const base = import.meta.env.BASE_URL;
  return entries.map(([alt, width, height], index) => ({
    src: `${base}${prefix}-${index + 1}.${extension}`,
    thumbnail: `${base}${prefix}-${index + 1}-thumb.jpg`,
    alt,
    width,
    height,
  }));
}

function ProjectGallery({ photos, title, heading = "Screenshots" }) {
  const dialog = useRef(null);
  const backdropPress = useRef(false);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const photo = photos[active];
  const closeHintId = useId();
  const wide = photos[0].width > photos[0].height;
  const thumbnailWidth = wide ? 360 : 220;

  const move = (direction) => {
    setActive((index) => (index + direction + photos.length) % photos.length);
  };

  return (
    <div className="project-gallery">
      <h3>{heading}</h3>
      <div className={`project-gallery-grid${wide ? " is-wide" : ""}`}>
        {photos.map((item, index) => (
          <button key={item.src} type="button" aria-label={`Enlarge ${item.alt}`} onClick={() => {
            setActive(index);
            window.dispatchEvent(new CustomEvent("portfolio:visual-transition", { detail: 450 }));
            setReady(false);
            dialog.current.showModal();
            setOpen(true);
          }}>
            <img src={item.thumbnail} alt="" width={thumbnailWidth} height={Math.round(item.height * thumbnailWidth / item.width)} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className={`project-gallery-dialog project-screenshot-dialog${wide ? " is-wide" : ""}`} aria-label={`${title} screenshots`}
        aria-describedby={closeHintId} onClose={() => { setOpen(false); backdropPress.current = false; }}
        onPointerDown={(event) => { backdropPress.current = event.target === event.currentTarget; }}
        onClick={(event) => {
          if (backdropPress.current && event.target === event.currentTarget) event.currentTarget.close();
          backdropPress.current = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
        <div className="project-screenshot-panel">
          {open && (
            <img className={ready ? "is-ready" : ""} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
              decoding="async" onLoad={() => setReady(true)} onError={() => setReady(true)} />
          )}
          <div className="project-gallery-nav">
            <button type="button" className="mini" onClick={() => move(-1)}>Previous</button>
            <span aria-live="polite">{active + 1} / {photos.length}</span>
            <button type="button" className="mini" onClick={() => move(1)}>Next</button>
          </div>
          <p id={closeHintId} className="screenshot-close-hint">Click outside or press Esc to close</p>
        </div>
      </dialog>
    </div>
  );
}

export default function Projects() {
  const { items } = useProjects();
  const [selected, setSelected] = useState(null);
  const [closing, setClosing] = useState(false);
  const current = items.find((project) => project.title === selected);
  const Demo = current ? demos[current.title] : null;

  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(() => {
      setSelected(null);
      setClosing(false);
    }, CLOSE_DURATION);
    return () => clearTimeout(timer);
  }, [closing]);

  function toggleProject(project) {
    const shouldClose = current === project && !closing;
    window.dispatchEvent(new CustomEvent("portfolio:visual-transition", {
      detail: shouldClose ? CLOSE_DURATION : 440,
    }));

    if (shouldClose) {
      setClosing(true);
    } else {
      setClosing(false);
      setSelected(project.title);
    }
  }


  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <p className="hint">Choose a project to see its details and preview.</p>
      <div className={`proj${current ? " has-preview" : ""}${closing ? " is-closing" : ""}`}>
        <div className="rows">
          {items.map((project) => {
            const isOpen = current === project;
            return (
              <div key={project.title} className={isOpen ? "prow on" : "prow"}>
                <button type="button" aria-expanded={isOpen && !closing} onClick={() => toggleProject(project)}>
                  <span>{project.title}</span><small>{project.type}, {project.year}</small>
                </button>
                {isOpen && (
                  <div className="pbody" inert={closing ? "" : undefined}>
                    <div className="pbody-content">
                      <p>{project.desc}</p>
                      <div className="chips">
                        {project.tech.map((tech) => <span key={tech} className="chip">{tech}</span>)}
                      </div>
                      {projectPhotos[project.title] && (
                        <ProjectGallery title={project.title} photos={projectPhotos[project.title]}
                          heading={project.title === chatbotTitle ? "Student app screenshots" : undefined} />
                      )}
                      {project.title === chatbotTitle && (
                        <ProjectGallery title="CampusAI admin portal" heading="Admin portal screenshots" photos={chatbotAdminPhotos} />
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {current && (
          <div className="phone" inert={closing ? "" : undefined} key={current.title} aria-label={`${current.title} preview`}>
            <span className="notch" />
            <div className="screen">
              {Demo ? <Demo /> : <p className="d-note pad">No preview for this project yet.</p>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
