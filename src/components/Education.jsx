import { useEffect, useRef, useState } from "react";

const educationData = [
  {
    id: 1,
    icon: "🏫",
    degree: "Secondary Education (10th)",
    school: "Anand Swaroop Arya Saraswati Vidya Mandir",
    location: "Roorkee, Uttarakhand",
    board: "CBSE Board",
    year: "2022",
    score: "83%",
    scoreValue: 83,
    color: "purple",
    current: false,
  },
  {
    id: 2,
    icon: "🎓",
    degree: "Senior Secondary Education (12th)",
    school: "Anand Swaroop Arya Saraswati Vidya Mandir",
    location: "Roorkee, Uttarakhand",
    board: "CBSE Board",
    year: "2024",
    score: "77%",
    scoreValue: 77,
    color: "cyan",
    current: false,
  },
  {
    id: 3,
    icon: "💻",
    degree: "B.Tech — Computer Science & Engineering",
    school: "COER University",
    location: "Roorkee, Uttarakhand",
    board: "Currently Pursuing",
    year: "2024 – 2028",
    score: "8.0 / 10",
    scoreValue: 80,
    color: "green",
    current: true,
  },
];

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );

    obs.observe(el);

    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function EduCard({ item, index }) {
  const [ref, inView] = useInView(0.2);
  const [hovered, setHovered] = useState(false);

  const delay = index * 200;

  return (
    <div
      ref={ref}
      className={`edu-card ${inView ? "edu-card--visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Timeline Dot */}
      <div className="edu-dot-wrap">
        <div
          className="edu-dot"
          style={{ transitionDelay: `${delay + 300}ms` }}
        />
        <div className="edu-dot-ring" />
      </div>

      {/* Card */}
      <div
        className={`edu-card-inner edu-card-inner--${item.color} ${
          hovered ? "edu-card-inner--hovered" : ""
        }`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Left Accent Bar */}
        <div
          className={`edu-accent-bar edu-accent-bar--${item.color} ${
            inView ? "edu-accent-bar--visible" : ""
          }`}
          style={{ transitionDelay: `${delay + 400}ms` }}
        />

        {/* Icon */}
        <div className={`edu-icon edu-icon--${item.color}`}>
          {item.icon}
        </div>

        {/* Top Row */}
        <div className="edu-card-top">
          <p className="edu-degree">{item.degree}</p>

          <span className={`edu-year-badge edu-year-badge--${item.color}`}>
            📅 {item.year}
          </span>
        </div>

        {/* School */}
        <p className="edu-school">
          🏛️ {item.school}
        </p>

        {/* Location + Board */}
        <p className="edu-board">
          📍 {item.location}
          &nbsp;|&nbsp;
          🎖️ {item.board}
        </p>

        {/* Score */}
        <div className="edu-score-row">
          <span className="edu-score-label">Score</span>

          <div className="edu-bar-wrap">
            <div
              className={`edu-bar edu-bar--${item.color}`}
              style={{
                width: inView ? `${item.scoreValue}%` : "0%",
                transitionDelay: "0.5s",
              }}
            />
          </div>

          <span
            className={`edu-score-value edu-score-value--${item.color}`}
          >
            {item.score}
          </span>
        </div>

        {/* Current Status */}
        {item.current && (
          <div className="edu-status-chip">
            <span className="edu-live-dot" />
            Currently Enrolled
          </div>
        )}
      </div>
    </div>
  );
}

export default function Education() {
  const [headingRef, headingInView] = useInView(0.3);
  const [lineRef, lineInView] = useInView(0.1);

  return (
    <section id="education" className="edu-section">
      <div className="edu-blob edu-blob--1" />
      <div className="edu-blob edu-blob--2" />

      <div className="edu-container">
        {/* Heading */}
        <div
          ref={headingRef}
          className={`edu-heading ${
            headingInView ? "edu-heading--visible" : ""
          }`}
        >
          <span className="edu-tag">My Journey</span>

          <h2 className="edu-title">
            My <span className="edu-gradient-text">Education</span>
          </h2>

          <p className="edu-subtitle">
            Building knowledge, one degree at a time.
          </p>
        </div>

        {/* Timeline */}
        <div ref={lineRef} className="edu-timeline">
          <div
            className={`edu-timeline-line ${
              lineInView ? "edu-timeline-line--visible" : ""
            }`}
          />

          {educationData.map((item, index) => (
            <EduCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}