import { useEffect, useRef } from "react";

const EXPERIENCES = [
  {
    id: 1,
    role: "Full Stack Developer",
    company: "Elvre Private Limited",
    location: "Haridwar, India",
    duration: "June 2025 – July 2025",
    type: "Internship",
    description:
      "Built and maintained a responsive React.js website for ELVRE with interactive UI, product pages, customer feedback integration, and deployment using GitHub Pages.",
    achievements: [
      "Developed a responsive React.js business website.",
      "Integrated Supabase for feedback and data management.",
      "Deployed and maintained the website on a live domain.",
    ],
    tags: [
      "React.js",
      "JavaScript",
      "HTML",
      "CSS",
      "Supabase",
      "GitHub Pages",
      "Git",
    ],
  },
]
const EDUCATION = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    school: "COER University",
    duration: "2024 – 2028",
    grade: "GPA: 8.O / 10.0",
  },
  {
    degree: "Senior Secondary Education (12th)",
    school: "Anand Swaroop Arya Saraswati Vidya Mandir",
    duration: "2023 – 2024",
    grade: "Percentage: 77%",
  },
  {
    degree: "Secondary Education (10th)",
    school: "Anand Swaroop Arya Saraswati Vidya Mandir",
    duration: "2021 – 2022",
    grade: "Percentage: 85%",
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  /* ── Scroll reveal ── */
  useEffect(() => {
    const observer =
      new IntersectionObserver(
        (entries) =>
          entries.forEach(
            (e) =>
              e.isIntersecting &&
              e.target.classList.add(
                "revealed"
              )
          ),
        {
          threshold: 0.12,
        }
      );

    const els =
      sectionRef.current?.querySelectorAll(
        ".reveal"
      );

    els?.forEach((el) =>
      observer.observe(el)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="experience section"
      ref={sectionRef}
    >
      <div className="container">

        {/* ── Section Header ── */}
        <div className="section__header reveal">
          <p className="section__tag">
            My Journey
          </p>

          <h2 className="section__title">
            Work{" "}
            <span className="text-accent">
              Experience
            </span>
          </h2>

          <div className="section__divider" />
        </div>

        <div className="experience__layout">

          {/* ── Timeline ── */}
          <div className="experience__timeline">

            {/* Vertical line */}
            <div className="experience__line" />

            {EXPERIENCES.map((exp, i) => (
              <div
                className={`experience__item reveal reveal--${
                  i % 2 === 0
                    ? "left"
                    : "right"
                } delay-${i + 1}`}
                key={exp.id}
              >
                                {/* Timeline dot */}
                <div
                  className={`experience__dot${
                    exp.current
                      ? " experience__dot--active"
                      : ""
                  }`}
                >
                  {exp.current && (
                    <span className="experience__dot-pulse" />
                  )}
                </div>

                <div
                  className={`experience__card glass-card${
                    exp.current
                      ? " experience__card--current"
                      : ""
                  }`}
                >
                  <div className="experience__card-header">
                    <div className="experience__card-meta">
                      <span className="experience__type">
                        {exp.type}
                      </span>
                    </div>

                    <span className="experience__duration">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        width="14"
                        height="14"
                      >
                        <rect
                          x="3"
                          y="4"
                          width="18"
                          height="18"
                          rx="2"
                        />

                        <line
                          x1="16"
                          y1="2"
                          x2="16"
                          y2="6"
                        />

                        <line
                          x1="8"
                          y1="2"
                          x2="8"
                          y2="6"
                        />

                        <line
                          x1="3"
                          y1="10"
                          x2="21"
                          y2="10"
                        />
                      </svg>

                      {exp.duration}
                    </span>
                  </div>

                  <h3 className="experience__role">
                    {exp.role}
                  </h3>

                  <div className="experience__company-row">
                    <span className="experience__company text-accent">
                      {exp.company}
                    </span>

                    <span className="experience__location">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        width="13"
                        height="13"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />

                        <circle
                          cx="12"
                          cy="10"
                          r="3"
                        />
                      </svg>

                      {exp.location}
                    </span>
                  </div>

                  <p className="experience__desc">
                    {exp.description}
                  </p>
                                    {/* Achievements */}
                  <ul className="experience__achievements">
                    {exp.achievements.map((ach, ai) => (
                      <li
                        className="experience__achievement"
                        key={ai}
                      >
                        <span className="experience__achievement-icon">
                          ▸
                        </span>

                        {ach}
                      </li>
                    ))}
                  </ul>

                  {/* Tech Tags */}
                  <div className="experience__tags">
                    {exp.tags.map((tag) => (
                      <span
                        className="projects__tag"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Education Sidebar ── */}
          <aside className="experience__education reveal reveal--right delay-2">
            <h3 className="experience__edu-title">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="20"
                height="20"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />

                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>

              Education
            </h3>

            {EDUCATION.map((edu, i) => (
              <div
                className="experience__edu-card glass-card"
                key={i}
              >
                <h4 className="experience__edu-degree">
                  {edu.degree}
                </h4>

                <p className="experience__edu-school text-accent">
                  {edu.school}
                </p>

                <div className="experience__edu-meta">
                  <span>{edu.duration}</span>

                  <span>{edu.grade}</span>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}