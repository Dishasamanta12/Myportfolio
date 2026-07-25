import { useEffect, useRef } from "react";
import aboutImage from "../assets/about.jpg";

const STATS = [
  {
    number: "3+",
    label: "Years Experience",
  },
  {
    number: "50+",
    label: "Projects Completed",
  },
  {
    number: "20+",
    label: "Happy Clients",
  },
  {
    number: "5+",
    label: "Awards Won",
  },
];

const CARDS = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: "Clean Code",
    desc: "I write readable, maintainable, and scalable code following best practices.",
  },

  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect
          x="2"
          y="3"
          width="20"
          height="14"
          rx="2"
        />
        <line
          x1="8"
          y1="21"
          x2="16"
          y2="21"
        />
        <line
          x1="12"
          y1="17"
          x2="12"
          y2="21"
        />
      </svg>
    ),
    title: "Responsive Design",
    desc: "Every project I build works flawlessly across all devices and screen sizes.",
  },

  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle
          cx="12"
          cy="12"
          r="3"
        />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
      </svg>
    ),
    title: "Performance",
    desc: "Optimized for speed, accessibility, and the best possible user experience.",
  },
];

export default function About() {
  const sectionRef = useRef(null);

  /* ── Scroll reveal ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    const els =
      sectionRef.current?.querySelectorAll(".reveal");

    els?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="about section"
      ref={sectionRef}
    >
      <div className="container">

        {/* ── Section Header ── */}
        <div className="section__header reveal">
          <p className="section__tag">
            Get To Know Me
          </p>

          <h2 className="section__title">
            About{" "}
            <span className="text-accent">
              Me
            </span>
          </h2>

          <div className="section__divider" />
        </div>

        {/* ── Main Grid ── */}
        <div className="about__grid">

          {/* Left: Image Block */}
          <div className="about__image-block reveal reveal--left">

            <div className="about__image-frame">
              <img
                src={aboutImage}
                alt="About Alex Johnson"
                className="about__image"
              />

              <div className="about__image-border" />
            </div>
          </div>

          {/* Right: Text Block */}
          <div className="about__text-block">
                        <p className="about__intro reveal reveal--right delay-1">
              I'm a passionate{" "}
              <span className="text-accent">
                Full Stack Developer and data analytics enthusiast
              </span>{" "}
              I'm a dedicated Computer Science Engineering student at COER University. I love designing modern user experiences, shipping scalable applications, and turning raw data into decisions.
            </p>

            <p className="about__body reveal reveal--right delay-2">
              I'm committed to building impactful software while expanding my expertise across both engineering and data-driven decision making.
            </p>

            {/* Trait Cards */}
            <div className="about__cards reveal reveal--up delay-3">
              {CARDS.map((card) => (
                <div
                  className="about__card glass-card"
                  key={card.title}
                >
                  <div className="about__card-icon">
                    {card.icon}
                  </div>

                  <div>
                    <h4 className="about__card-title">
                      {card.title}
                    </h4>

                    <p className="about__card-desc">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Row */}
            <div className="about__actions reveal reveal--up delay-4">
              <a
                href="/resume.pdf"
                download
                className="btn btn--primary"
              >
                Download CV

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  width="16"
                  height="16"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />

                  <polyline points="7 10 12 15 17 10" />

                  <line
                    x1="12"
                    y1="15"
                    x2="12"
                    y2="3"
                  />
                </svg>
              </a>

              <button
                className="btn btn--outline"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
              >
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

