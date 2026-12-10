import { useEffect, useRef, useState } from "react";
import useProjects from "../hooks/useProjects.js";
import { demos } from "./Demos.jsx";

const CLOSE_DURATION = 240;
const chatbotTitle = "SSU AI Chatbot (Capstone)";
const chatbotPhotos = Array.from({ length: 6 }, (_, index) => ({
  src: `${import.meta.env.BASE_URL}ssu-chatbot-${index + 1}.jpg`,
  thumbnail: `${import.meta.env.BASE_URL}ssu-chatbot-${index + 1}-thumb.jpg`,
  alt: `SSU AI Chatbot screenshot ${index + 1}`,
}));

function ChatbotGallery() {
  const dialog = useRef(null);
  const backdropPress = useRef(false);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const photo = chatbotPhotos[active];

  const move = (direction) => {
    setActive((index) => (index + direction + chatbotPhotos.length) % chatbotPhotos.length);
  };

  return (
    <div className="project-gallery">
      <h3>Screenshots</h3>
      <div className="project-gallery-grid">
        {chatbotPhotos.map((item, index) => (
          <button key={item.src} type="button" aria-label={`Enlarge ${item.alt}`} onClick={() => {
            setActive(index);
            window.dispatchEvent(new CustomEvent("portfolio:visual-transition", { detail: 450 }));
            setReady(false);
            dialog.current.showModal();
            setOpen(true);
          }}>
            <img src={item.thumbnail} alt="" width="220" height="489" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="project-gallery-dialog project-screenshot-dialog" aria-label="SSU AI Chatbot screenshots"
        aria-describedby="screenshot-close-hint" onClose={() => { setOpen(false); backdropPress.current = false; }}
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
            <img className={ready ? "is-ready" : ""} src={photo.src} alt={photo.alt} width="922" height="2048"
              decoding="async" onLoad={() => setReady(true)} onError={() => setReady(true)} />
          )}
          <div className="project-gallery-nav">
            <button type="button" className="mini" onClick={() => move(-1)}>Previous</button>
            <span aria-live="polite">{active + 1} / {chatbotPhotos.length}</span>
            <button type="button" className="mini" onClick={() => move(1)}>Next</button>
          </div>
          <p id="screenshot-close-hint">Click outside or press Esc to close</p>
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
                      {project.title === chatbotTitle && <ChatbotGallery />}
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
