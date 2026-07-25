import { useEffect, useRef } from "react";
import disha from "../assets/about.jpg";

export default function Hero() {
  const heroRef = useRef(null);

  /* ── Parallax subtle mouse effect ── */
  useEffect(() => {
    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;

      const floaters = heroRef.current?.querySelectorAll(
        ".hero__floater"
      );

      floaters?.forEach((el, i) => {
        const depth = (i + 1) * 0.4;

        el.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    };

    window.addEventListener("mousemove", onMouseMove);

    return () =>
      window.removeEventListener("mousemove", onMouseMove);
  }, []);

  const handleScroll = (href) => {
    document
      .querySelector(href)
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section
      id="home"
      className="hero"
      ref={heroRef}
    >
      {/* ── Background decorative blobs ── */}
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />
      <div className="hero__grid-overlay" />

      {/* ── Floating particles ── */}
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className={`hero__floater hero__floater--${i + 1}`}
        />
      ))}

      <div className="container hero__inner">
        {/* ── Left: Text Content ── */}
        <div className="hero__content">
          <p className="hero__greeting animate-fade-up">
            <span className="hero__greeting-line" />
            Hello, I'm
          </p>

          <h1 className="hero__name animate-fade-up delay-1">
            Disha{" "}
            <span className="hero__name-accent">
              Samanta
            </span>
          </h1>

          <div className="hero__title-wrapper animate-fade-up delay-2">
            <span className="hero__title-prefix">
              &lt;
            </span>

            <span className="hero__title">
              Full Stack Developer
            </span>

            <span className="hero__title-prefix">
              /&gt;
            </span>
          </div>

          <p className="hero__description animate-fade-up delay-3">
            Passionate Full Stack Web Developer and aspiring Data Analyst pursuing B.Tech in Computer Science & Engineering. I build modern, scalable web applications and turn data into meaningful insights.
          </p>

          {/* ── CTA Buttons ── */}
          <div className="hero__actions animate-fade-up delay-4">
            <button
              className="btn btn--primary btn--ripple"
              onClick={() =>
                handleScroll("#projects")
              }
            >
              View My Work
              <span className="btn__arrow">
                →
              </span>
            </button>

            <button
              className="btn btn--outline"
              onClick={() =>
                handleScroll("#contact")
              }
            >
              Let's Talk
            </button>
          </div>

          {/* ── Social Links ── */}
          <div className="hero__socials animate-fade-up delay-5">
            <a
              href="https://github.com/Dishasamanta12"
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              aria-label="GitHub"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/dishasamanta"
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
              </svg>
            </a>
          </div>
        </div>

        {/* ── Right: Image ── */}
        <div className="hero__image-wrapper animate-fade-left">
          <div className="hero__image-ring hero__image-ring--outer" />
          <div className="hero__image-ring hero__image-ring--inner" />
          <div className="hero__image-glow" />

          <div className="hero__image-container">
            <img
              src={disha}
              alt="Disha Samanta - Full Stack Developer"
              className="hero__image"
            />
                      </div>

          {/* Floating badge */}
          <div className="hero__badge hero__badge--exp">
            <span className="hero__badge-number">
              React.js
            </span>

            <span className="hero__badge-text">
              Frontend
            </span>
          </div>

          <div className="hero__badge hero__badge--projects">
            <span className="hero__badge-number">
              SQL
            </span>

            <span className="hero__badge-text">
              Data Analytics
            </span>
          </div>

          <div className="hero__badge hero__badge--new">
            <span className="hero__badge-number">
              Supabase
            </span>
            <span className="hero__badge-text">
              Database
            </span>
          </div>
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="hero__scroll-indicator">
        <span className="hero__scroll-text">
          Scroll Down
        </span>

        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
      </div>
    </section>
  );
}