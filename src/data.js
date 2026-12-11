export const profile = {
  name: "Joedre Marl Villanueva",
  fullName: "Joedre Marl Villanueva",
  role: "AI-Assisted Developer",
  tagline: "I build mobile and web apps with Flutter, Next.js and Firebase, using AI to code, debug and ship faster.",
  about:
    "I'm a Bachelor of Science in Information Technology student at Samar State University in Catbalogan City, Samar, and a Dean's Lister (2025, 2026). As an AI-assisted developer, I use AI for coding, code generation and debugging to build mobile and web apps faster, and I like working on projects people at school actually use.",
  email: "joedrevill@gmail.com",
  location: "Catbalogan City, Samar, Philippines",
  resume: "/resume.pdf", // file lives in /public
    // ...your existing fields
};

export const nav = ["Home", "About", "Projects", "Contact"];

export const stack = ["Flutter", "Dart", "Next.js", "Firebase", "Tailwind CSS", "Node.js", "JavaScript", "PHP", "MySQL", "Cloudinary", "Python", "Figma"];

export const skills = [
  { group: "AI-Assisted Development", items: ["AI-powered coding", "Code generation", "Debugging", "Problem solving"] },
  { group: "Languages", items: ["JavaScript", "Dart", "PHP", "C", "Python"] },
  { group: "Frameworks", items: ["Flutter", "Next.js", "Node.js", "Tailwind CSS"] },
  { group: "Data & Cloud", items: ["Firebase", "MySQL", "Cloudinary"] },
  { group: "Tools", items: ["Figma", "Microsoft Excel"] },
];

export const projects = [
  {
    title: "SSU AI Chatbot (Capstone)",
    year: "2025 – Present",
    type: "Mobile and web app",
    desc: "An AI chatbot with a verified knowledge base for Samar State University students. I'm one of the main programmers, handling the Flutter and Tailwind interfaces and the project documentation.",
    tech: ["Flutter", "Next.js", "Tailwind", "Firebase", "Cloudinary"],
  },
  {
    title: "SSU Marketplace",
    year: "2025",
    type: "Mobile app",
    desc: "A marketplace where SSU students buy and sell books, uniforms and gadgets. It has real-time chat and sign-in limited to verified student accounts.",
    tech: ["Dart", "Flutter", "Firebase"],
  },
  {
    title: "Event Suggestion App",
    year: "2026",
    type: "Mobile app",
    desc: "Users propose local events and vote them up or down. A live ranking feed pushes the most popular suggestions to the top.",
    tech: ["Dart", "Flutter", "Firebase"],
  },
  {
    title: "Fitness Tracker",
    year: "2024",
    type: "Web app",
    desc: "Tracks health metrics with BMI calculation, workout recommendations and reminders.",
    tech: ["HTML", "CSS", "Node.js", "MySQL", "PHP"],
  },
];

export const galleryItems = [
  { title: "PHP Web Application Framework: CodeIgniter 4 (Intermediate)", by: "DICT Regional Office 8", date: "June 2026", img: "/certificate.png" },
  { title: "Figma Design Workshop", by: "Participant", date: "October 2025", img: "/figma.png" },
  { title: "Introduction to HTML", by: "Sololearn", date: "January 12, 2024", img: "/sololearn-html.png" },
  { title: "Introduction to CSS", by: "Sololearn", date: "January 18, 2024", img: "/sololearn-css.png" },
  { title: "IT Fair 2023 — Event stage", by: "Catbalogan City", img: "/it-fair-2023-stage.jpg", portrait: true },
  { title: "IT Fair 2023 — Participant badge", by: "Catbalogan City", img: "/it-fair-2023-badge.jpg", portrait: true },
  { title: "NAST Philippines — Group photo", img: "/nast-philippines-group.jpg" },
  { title: "RFID in semiconductor manufacturing — Tech talk", img: "/semiconductor-rfid-talk.jpg", portrait: true },
];

export const experience = [
  {
    role: "SPES Student Worker",
    org: "City Treasurer's Office (CTO), Catbalogan City, Samar",
    period: "2026",
    points: [
      "Assisted in processing and maintaining office documents using computer-based applications.",
      "Used Microsoft Excel to encode, organize, and manage financial and administrative records.",
      "Built teamwork, communication, and time-management skills through assigned tasks.",
    ],
  },
  {
    role: "Software Developer & Documentation Contributor (Capstone Project 1 & Capstone Project 2)",
    org: "Samar State University, Catbalogan City, Samar",
    period: "2025 – Present",
    points: [
      "One of the primary programmers for a mobile-based AI chatbot with a verified knowledge base for SSU students, from architecture to deployment.",
      "Built the frontend UI/UX with Flutter and Tailwind CSS across the mobile app and web components.",
      "Worked with a team of four on technical reports, system specifications and research papers, and contributed to analysis, testing and evaluation.",
    ],
  },
  {
    role: "Freelance Software Developer",
    org: "Independent",
    period: "Started in 2024",
    points: [
      "Built custom software systems for student clients on a paid, per-project basis.",
    ],
  },
];

export const services = [
  { icon: "mobile", title: "Mobile app development", desc: "Building Flutter apps with Firebase back ends, like a campus marketplace and an event voting app.", tools: ["Dart", "Flutter", "Firebase"] },
  { icon: "web", title: "Web development", desc: "Building web apps with Next.js, Node.js and PHP, styled with Tailwind CSS.", tools: ["JavaScript", "Next.js", "Node.js", "PHP", "Tailwind CSS"] },
  { icon: "ui", title: "UI/UX design", desc: "Designing the interface in Figma and building it as Flutter and Tailwind screens.", tools: ["Figma", "Flutter", "Tailwind CSS"] },
  { icon: "data", title: "Databases and cloud", desc: "Structuring data and real-time features with Firebase, MySQL and Cloudinary.", tools: ["Firebase", "MySQL", "Cloudinary"] },
  { icon: "ai", title: "AI-assisted development", desc: "Using AI for coding, code generation, debugging and problem solving to build faster.", tools: ["AI-powered coding", "Code generation", "Debugging", "Problem solving"] },
  { icon: "docs", title: "Documentation and analysis", desc: "Writing technical reports, system specifications and research papers, and helping with system analysis and testing.", tools: [] },
];
export const socials = {
  github: "",   // e.g. "https://github.com/your-username"
  linkedin: "https://www.linkedin.com/in/joedre-marl-villanueva-a01aa844a/",
};
