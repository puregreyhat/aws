import { useEffect, useState } from "react";
import "./styles.css";

const slides = [
  {
    eyebrow: "AWS CLOUD TECHNOLOGY CONSULTANT · COURSERA",
    title: "When the deadline hits.",
    body: "Designing a cloud solution that stays calm when demand suddenly becomes loud.",
    points: ["Use case: a university scholarship portal", "Deadline-day traffic rises sharply", "Goal: availability without permanent idle capacity"],
    kind: "hero",
  },
  {
    eyebrow: "01 · WHAT I LEARNED",
    title: "Cloud is a decision, not a destination.",
    body: "The certificate connected IT foundations, AWS services, development, automation, DevOps, data, and consultant thinking.",
    points: ["Understand networks, servers, storage, and cloud basics", "Select services based on business requirements", "Operate, troubleshoot, automate, and communicate the design"],
    kind: "learning",
  },
  {
    eyebrow: "02 · NINE COURSES · ONE ROLE",
    title: "Each course adds one layer.",
    body: "Understand the foundations, choose services, build applications, operate them, and review the result like a consultant.",
    points: ["Foundations create technical vocabulary", "Development and DevOps turn ideas into systems", "The capstone applies the Well-Architected mindset"],
    kind: "course-map",
  },
  {
    eyebrow: "03 · THE CLIENT BRIEF",
    title: "A scholarship portal has one very loud hour.",
    body: "On deadline day, traffic surges. Applications must stay available, documents must stay private, and idle infrastructure should not become an unnecessary cost.",
    points: ["Applicants submit forms and supporting documents", "The portal must survive a 10× traffic spike", "The client needs security, reliability, and cost control"],
    kind: "brief",
  },
  {
    eyebrow: "04 · THE TRANSLATION",
    title: "Business pressure becomes architecture.",
    body: "Each AWS service answers a specific requirement. The design is small, deliberate, and ready to stretch.",
    points: ["API Gateway receives requests", "Lambda runs application logic on demand", "DynamoDB stores records; S3 stores private documents", "IAM and CloudWatch protect and observe the system"],
    kind: "architecture",
  },
  {
    eyebrow: "05 · THE OPERATION",
    title: "A launch is not the finish line.",
    body: "The system must be deployed, monitored, secured, tested, and improved after the first user arrives.",
    points: ["Python code is tested before deployment", "Automation makes infrastructure repeatable", "Logs, metrics, and alarms help the team recover quickly"],
    kind: "operation",
  },
  {
    eyebrow: "06 · MEASURE THE DESIGN",
    title: "Reliable means measurable.",
    body: "Availability, security, performance, and cost are not slogans. They are questions the design must answer.",
    points: ["Can users submit during the traffic spike?", "Can only the right people access documents?", "Can the team see failures and control operating cost?"],
    kind: "metrics",
  },
  {
    eyebrow: "07 · FINAL TAKEAWAY",
    title: "Cloud consulting is translation.",
    body: "Business pressure → technical requirement → defensible architecture.",
    points: ["A consultant translates business language into technical choices", "The best architecture is explainable and measurable", "Cloud decisions should serve the real requirement"],
    kind: "close",
  },
];

function Architecture() {
  return (
    <div className="architecture" aria-label="AWS architecture illustration">
      <div className="arch-node user">APPLICANTS<span>browser / mobile</span></div>
      <div className="arch-arrow">→</div>
      <div className="arch-node accent-node">API GATEWAY<span>secure entry</span></div>
      <div className="arch-arrow">→</div>
      <div className="arch-node accent-node">LAMBDA<span>run on request</span></div>
      <div className="arch-arrow">→</div>
      <div className="arch-node">DYNAMODB<span>application records</span></div>
      <div className="arch-node lower">S3 · private documents</div>
      <div className="arch-node lower">IAM · access control</div>
      <div className="arch-node lower">CLOUDWATCH · visibility</div>
    </div>
  );
}

function SlideVisual({ kind }) {
  if (kind === "hero") return <div className="hero-orbit"><i /><i /><i /><b>business<br />need</b><strong>cloud<br />design</strong></div>;
  if (kind === "learning") return <div className="learning-stack"><span>FOUNDATIONS</span><span>AWS SERVICES</span><span>BUILD + OPERATE</span><span>CONSULT</span></div>;
  if (kind === "course-map") return <div className="course-map">{["UNDERSTAND", "CHOOSE", "BUILD", "OPERATE", "ADVISE", "REVIEW"].map((item, index) => <span key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</span>)}</div>;
  if (kind === "brief") return <div className="brief-visual"><div className="pulse-ring" /><strong>10×</strong><span>traffic surge</span><small>one deadline hour</small></div>;
  if (kind === "architecture") return <Architecture />;
  if (kind === "operation") return <div className="operation-line"><span>CODE</span><i>→</i><span>DEPLOY</span><i>→</i><span>OBSERVE</span><i>→</i><span>IMPROVE</span></div>;
  if (kind === "metrics") return <div className="metrics"><div><span>AVAILABILITY</span><i style={{width: "92%"}} /></div><div><span>SECURITY</span><i style={{width: "86%"}} /></div><div><span>PERFORMANCE</span><i style={{width: "78%"}} /></div><div><span>COST CONTROL</span><i style={{width: "70%"}} /></div></div>;
  return <div className="principles"><span>SECURE</span><span>SCALABLE</span><span>OBSERVABLE</span><span>COST-AWARE</span></div>;
}

function App() {
  const [active, setActive] = useState(0);
  const [presenting, setPresenting] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const slide = slides[active];
  const go = (direction) => setActive((current) => Math.max(0, Math.min(slides.length - 1, current + direction)));
  const isFullscreen = () => Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  const enterFullscreen = async () => {
    const root = document.documentElement;
    if (root.requestFullscreen) await root.requestFullscreen();
    else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
  };
  const leaveFullscreen = async () => {
    if (document.exitFullscreen) await document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  };
  const toggleFullscreen = async () => {
    try {
      if (isFullscreen()) await leaveFullscreen();
      else await enterFullscreen();
    } catch {
      setFullscreen(false);
    }
  };
  useEffect(() => {
    const syncFullscreen = () => setFullscreen(isFullscreen());
    document.addEventListener("fullscreenchange", syncFullscreen);
    document.addEventListener("webkitfullscreenchange", syncFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
      document.removeEventListener("webkitfullscreenchange", syncFullscreen);
    };
  }, []);

  return (
    <main className={presenting ? "app presenting" : "app"}>
      <div className="grain" />
      <header className="topbar">
        <div className="brand"><b>aws</b><span>cloud technology consultant<small>professional certificate · presentation</small></span></div>
        <div className="top-actions"><span className="live-dot" /> {presenting ? "PRESENTATION MODE" : "INTERACTIVE DECK"} <button className="fullscreen-button" onClick={toggleFullscreen}>{fullscreen ? "EXIT FULLSCREEN" : "FULLSCREEN"}</button></div>
      </header>

      <section className="deck-shell">
        <div className="deck-meta"><span>PROGRESSIVE ELECTIVE COURSE</span><span>{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span></div>
        <div className="slide-card" key={active}>
          <div className="slide-copy">
            <p className="eyebrow">{slide.eyebrow}</p>
            <h1>{slide.title}</h1>
            <p className="body-copy">{slide.body}</p>
            <ul className="talking-points">{slide.points.map((point) => <li key={point}>{point}</li>)}</ul>
            {active === 0 && <button className="primary" onClick={async () => { setPresenting(true); try { await enterFullscreen(); } catch { setFullscreen(false); } }}>Start presentation <span>→</span></button>}
            {active === 3 && <div className="quote">“Keep applications available, protect documents, and avoid paying for idle servers.”</div>}
            {active === 7 && <div className="closing-line">The best cloud answer is not the biggest architecture.</div>}
          </div>
          <div className={`slide-visual ${slide.kind}`}><SlideVisual kind={slide.kind} /></div>
        </div>
        <div className="deck-controls">
          <button aria-label="Previous slide" onClick={() => go(-1)} disabled={active === 0}>←</button>
          <div className="dots">{slides.map((_, index) => <button key={index} aria-label={`Go to slide ${index + 1}`} className={index === active ? "active" : ""} onClick={() => setActive(index)} />)}</div>
          <button aria-label="Next slide" onClick={() => go(1)} disabled={active === slides.length - 1}>→</button>
        </div>
        <div className="deck-hint">Use the arrows to move through the story <span>·</span> AWS-hosted presentation prototype</div>
      </section>

      {presenting && <button className="exit-presenting" onClick={() => setPresenting(false)}>Exit presentation</button>}
    </main>
  );
}

import { createRoot } from "react-dom/client";
createRoot(document.getElementById("root")).render(<App />);
