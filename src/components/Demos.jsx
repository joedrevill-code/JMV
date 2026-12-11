import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";

/* Interactive previews built for this site. They show how each app works; the data is sample data. */

const events = [
  { id: 1, t: "Night market by the pier", c: "Food", v: 14 },
  { id: 2, t: "Campus clean-up drive", c: "Community", v: 9 },
  { id: 3, t: "Open mic night", c: "Music", v: 6 },
  { id: 4, t: "Inter-college fun run", c: "Sports", v: 4 },
];
export function EventDemo() {
  const [items, setItems] = useState(events);
  const [cat, setCat] = useState("All");
  const [mine, setMine] = useState({});
  const categoryRail = useRef(null);
  const categoryId = useId();
  const [directions, setDirections] = useState({ left: false, right: false });

  useEffect(() => {
    const rail = categoryRail.current;
    function updateDirections() {
      const left = rail.scrollLeft > 1;
      const right = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 1;
      setDirections((current) => current.left === left && current.right === right ? current : { left, right });
    }

    const observer = new ResizeObserver(updateDirections);
    observer.observe(rail);
    for (const chip of rail.children) observer.observe(chip);
    rail.addEventListener("scroll", updateDirections, { passive: true });
    updateDirections();
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", updateDirections);
    };
  }, []);

  function scrollCategories(direction) {
    const rail = categoryRail.current;
    rail.scrollBy({ left: direction * rail.clientWidth * .75 });
  }
  const vote = (id, d) => {
    const cur = mine[id] || 0, next = cur === d ? 0 : d;
    setMine({ ...mine, [id]: next });
    setItems(items.map((i) => (i.id === id ? { ...i, v: i.v - cur + next } : i)));
  };
  const shown = items.filter((i) => cat === "All" || i.c === cat).sort((a, b) => b.v - a.v);
  return (
    <div className="d">
      <div className="event-demo-heading">
        <h4>Event ideas</h4>
        <div className="event-category-controls" role="group" aria-label="Scroll event categories">
          <button type="button" aria-label="Scroll categories left" aria-controls={categoryId} disabled={!directions.left}
            onClick={() => scrollCategories(-1)}>‹</button>
          <button type="button" aria-label="Scroll categories right" aria-controls={categoryId} disabled={!directions.right}
            onClick={() => scrollCategories(1)}>›</button>
        </div>
      </div>
      <div className="d-tabs event-category-rail" id={categoryId} ref={categoryRail} role="group" aria-label="Event categories" tabIndex={0}>
        {["All", "Food", "Community", "Music", "Sports"].map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <ul className="d-list">
        {shown.map((i) => (
          <motion.li layout transition={{ type: "spring", stiffness: 500, damping: 38 }} key={i.id}>
            <span className="votes">
              <button aria-label={`Upvote ${i.t}`} aria-pressed={mine[i.id] === 1} onClick={() => vote(i.id, 1)}>▲</button>
              <b>{i.v}</b>
              <button aria-label={`Downvote ${i.t}`} aria-pressed={mine[i.id] === -1} onClick={() => vote(i.id, -1)}>▼</button>
            </span>
            <span>{i.t}<small>{i.c}</small></span>
          </motion.li>
        ))}
      </ul>
      <p className="d-note">Vote and the ranking re-sorts live.</p>
    </div>
  );
}

const goods = [
  { id: 1, n: "Calculus textbook", p: 250, t: "Books" },
  { id: 2, n: "PE uniform (M)", p: 180, t: "Uniforms" },
  { id: 3, n: "Scientific calculator", p: 350, t: "Gadgets" },
  { id: 4, n: "Notebook bundle", p: 90, t: "Supplies" },
];
export function MarketDemo() {
  const [open, setOpen] = useState(null);
  const [chat, setChat] = useState({});
  const ask = (id) => {
    setChat((c) => ({ ...c, [id]: [{ me: 1, t: "Is this still available?" }] }));
    setTimeout(() => setChat((c) => ({ ...c, [id]: [...(c[id] || []), { t: "Yes, still available. Meet at the campus gate?" }] })), 800);
  };
  return (
    <div className="d">
      <h4>Campus marketplace</h4>
      <ul className="d-list">
        {goods.map((g) => (
          <li key={g.id} className="col">
            <button className="item" aria-expanded={open === g.id} onClick={() => setOpen(open === g.id ? null : g.id)}>
              <span>{g.n}<small>{g.t}</small></span><b>₱{g.p}</b>
            </button>
            {open === g.id && (
              <div className="thread">
                {(chat[g.id] || []).map((m, i) => <p key={i} className={m.me ? "me" : "them"}>{m.t}</p>)}
                {!chat[g.id] && <button className="mini" onClick={() => ask(g.id)}>Message seller</button>}
              </div>
            )}
          </li>
        ))}
      </ul>
      <p className="d-note">Tap an item, then message the seller.</p>
    </div>
  );
}

const qa = [
  ["What are you built with?", "Flutter and Tailwind CSS interfaces, Next.js, Firebase and Cloudinary."],
  ["Who is it for?", "Students of Samar State University."],
  ["Where do answers come from?", "A verified knowledge base, so replies stay grounded in checked information."],
];
export function ChatDemo() {
  const [log, setLog] = useState([{ bot: 1, t: "Hi! Ask me about this project." }]);
  const [wait, setWait] = useState(false);
  const asked = log.filter((m) => !m.bot).map((m) => m.t);
  const send = ([q, a]) => {
    setLog((l) => [...l, { t: q }]); setWait(true);
    setTimeout(() => { setLog((l) => [...l, { bot: 1, t: a }]); setWait(false); }, 900);
  };
  return (
    <div className="d">
      <h4>Campus chatbot</h4>
      <div className="d-chat" aria-live="polite">
        {log.map((m, i) => <p key={i} className={m.bot ? "them" : "me"}>{m.t}</p>)}
        {wait && <p className="them typing"><i /><i /><i /></p>}
      </div>
      <div className="d-tabs wrap">
        {qa.filter(([q]) => !asked.includes(q)).map((x) => <button key={x[0]} disabled={wait} onClick={() => send(x)}>{x[0]}</button>)}
      </div>
    </div>
  );
}

export function FitnessDemo() {
  const [h, setH] = useState(170), [w, setW] = useState(65);
  const bmi = w / (h / 100) ** 2;
  const [cat, tip] = bmi < 18.5 ? ["Underweight", "Strength training 3 days a week, with enough food to support it."]
    : bmi < 25 ? ["Normal", "A mix of cardio and strength, 4 days a week."]
    : bmi < 30 ? ["Overweight", "Brisk walking plus light strength work, 3 to 4 days a week."]
    : ["Obese", "Low-impact cardio and light strength work, building up slowly."];
  return (
    <div className="d">
      <h4>Fitness tracker</h4>
      <label className="rng">Height <b>{h} cm</b><input type="range" min="140" max="200" value={h} onChange={(e) => setH(+e.target.value)} /></label>
      <label className="rng">Weight <b>{w} kg</b><input type="range" min="35" max="120" value={w} onChange={(e) => setW(+e.target.value)} /></label>
      <div className="bmi"><span>BMI</span><strong>{bmi.toFixed(1)}</strong><em>{cat}</em></div>
      <div className="scale"><i style={{ left: `${Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100))}%` }} /></div>
      <p className="d-note">{tip}</p>
    </div>
  );
}

export const demos = {
  "Event Suggestion App": EventDemo,
  "SSU Marketplace": MarketDemo,
  "SSU AI Chatbot (Capstone)": ChatDemo,
  "Fitness Tracker": FitnessDemo,
};
