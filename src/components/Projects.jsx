import { useEffect, useRef, useState } from "react";
import fakeUserDetectionImage from "../assets/fakeuserImg.png";
import spotifyVoiceAssistantImage from "../assets/spotifyImg.png";
import smsSpamDetectionImage from "../assets/smsImg.png";
import aiHealthcareChatbotImage from "../assets/healthcareImg.png";
import vehicleSpeedDetectionImage from "../assets/vehicleImg.png";
import portfolioWebsiteImage from "../assets/portfolioImg.png";

const PROJECTS = [
  {
    id: 1,
    title: "Fake user detection system",
    description:
      "Developed a system to identify fake user accounts by analyzing user behaviour and activity patterns using machine learning techniques.",
    image: fakeUserDetectionImage,
    tags: [
      "python",
      "Machine Learning",
      "Pandas",
      "NumPy",
      "Scikit-learn",
    ],
    github: "https://github.com/Dishasamanta12/fake-user-detection",
  },

  {
    id: 2,
    title: "Spotify Voice Assistant",
    description:
      "Built a voice-controlled assistant that can open Spotify, search songs, and play music using voice commands",
    image: spotifyVoiceAssistantImage,
    tags: [
      "Python",
      "Speech Recognition",
      "PyAudio",
      "Spotify API",
      "Pyttsx3",
 
    ],
    github: "https://github.com/Dishasamanta12/spotify-voice-assistant",
  },

  {
    id: 3,
    title: "SMS Spam Detection",
    description:
      "Developed a system to identify and filter out spam messages or legitimate messages using Natural Language Processing (NLP) techniques and machine learning algorithms.",
    image: smsSpamDetectionImage,
    tags: [
      "Python",
      "NLP",
      "Scikit-learn",
      "Pandas",
      "TF-IDF Vectorizer",
      "Logistic Regression",
    ],
    github: "https://github.com/Dishasamanta12/sms-spam-detection",
  },

  {
    id: 4,
    title: "AI Healthcare Chatbot",
    description:
      "Developed a chatbot that provides basic healthcare guidance and answers common medical queries using AI techniques.",
    image: aiHealthcareChatbotImage,
    tags: [
      "Python",
      "Flask",
      "NLP",
      "Scikit-learn",
    ],
    github: "https://github.com/Dishasamanta12/ai-healthcare-chatbot",
  },

  {
    id: 5,
    title: "Vehicle Speed Detection from Video",
    description:
      "Designed a computer vision system to estimate vehicle speed from traffic videos using object detection and tracking.",
    image: vehicleSpeedDetectionImage,
    tags: [
      "Python",
      "OpenCV",
      "YOLO",
      "NumPy",
    ],
    github: "https://github.com/Dishasamanta12/vehicle-speed-detection",
  },

  {
    id: 6,
    title: "My Portfolio Website",
    description:
      "Designed and developed a responsive personal portfolio website to showcase projects, skills, and contact information with modern UI and animations.",
    image: portfolioWebsiteImage,
    tags: [
      "React.js",
      "JavaScript",
      "HTML",
      "CSS",
      "GitHub Pages",
      "AOS Library",
    ],
    github: "https://github.com/Dishasamanta12/my-portfolio-website",
  },
];


export default function Projects() {
  const sectionRef = useRef(null);
  const visible = PROJECTS;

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
          threshold: 0.1,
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
      id="projects"
      className="projects section"
      ref={sectionRef}
    >
      <div className="container">

        {/* ── Section Header ── */}
        <div className="section__header reveal">
          <p className="section__tag">
            What I've Built
          </p>

          <h2 className="section__title">
            Featured{" "}
            <span className="text-accent">
              Projects
            </span>
          </h2>

          <div className="section__divider" />
        </div>

        {/* ── Project Cards Grid ── */}
        <div className="projects__grid">
          {visible.map((project, i) => (
            <article
              className={`projects__card glass-card reveal reveal--up delay-${
                (i % 3) + 1
              }${
                project.featured
                  ? " projects__card--featured"
                  : ""
              }`}
              key={project.id}
            >
              {/* Featured Badge */}
              {project.featured && (
                <span className="projects__featured-badge">
                  Featured
                </span>
              )}

              {/* Image */}
              <div className="projects__card-image-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="projects__card-image"
                  loading="lazy"
                />

                <div className="projects__card-overlay">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="projects__overlay-btn"
                    aria-label="GitHub"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      width="20"
                      height="20"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Card Body */}
              <div className="projects__card-body">
                <h3 className="projects__card-title">
                  {project.title}
                </h3>

                <p className="projects__card-desc">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="projects__card-tags">
                  {project.tags.map((tag) => (
                    <span
                      className="projects__tag"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="projects__card-actions">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--outline btn--sm"
                  >
                    GitHub

                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      width="14"
                      height="14"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ── View All Button ── */}
        <div className="projects__more reveal reveal--up delay-3">
          <a
            href="https://github.com/Dishasamanta12?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="btn btn--outline"
          >
            View All Projects on GitHub

            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="18"
              height="18"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}