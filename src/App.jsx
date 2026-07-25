// src/App.jsx

import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./styles/global.css";

/* ─────────────────────────────────────────────
   Page Loader
───────────────────────────────────────────── */

function Loader() {
  return (
    <div className="loader">
      <div className="loader__inner">

        <div className="loader__logo">
          <span className="navbar__logo-bracket">&lt;</span>
          <span className="navbar__logo-name">Dev</span>
          <span className="navbar__logo-accent">Portfolio</span>
          <span className="navbar__logo-bracket">/&gt;</span>
        </div>

        <div className="loader__bar">
          <div className="loader__bar-fill" />
        </div>

        <p className="loader__text">
          Loading...
        </p>

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Custom Cursor
───────────────────────────────────────────── */

function Cursor() {
  useEffect(() => {
    const dot = document.querySelector(".cursor__dot");
    const ring = document.querySelector(".cursor__ring");

    const move = (e) => {
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    const grow = () => {
      ring.classList.add("cursor__ring--hover");
    };

    const shrink = () => {
      ring.classList.remove("cursor__ring--hover");
    };

    window.addEventListener("mousemove", move);

    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <>
      <div className="cursor__dot" />
      <div className="cursor__ring" />
    </>
  );
}

/* ─────────────────────────────────────────────
   App
───────────────────────────────────────────── */

export default function App() {
  const [loading, setLoading] = useState(true);

  /* Initial Loader */

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  /* Smooth Scroll */

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Cursor />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  );
}