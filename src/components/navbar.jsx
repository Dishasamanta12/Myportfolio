import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const menuRef = useRef(null);

  /* ── Scroll: blur + active-section detection ── */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map((l) =>
        document.querySelector(l.href)
      );

      let current = "#home";

      sections.forEach((sec) => {
        if (sec && window.scrollY >= sec.offsetTop - 120) {
          current = `#${sec.id}`;
        }
      });

      setActiveLink(current);
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Close menu on outside click ── */
  useEffect(() => {
    const handler = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () =>
      document.removeEventListener("mousedown", handler);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);

    const el = document.querySelector(href);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`navbar${
        scrolled ? " navbar--scrolled" : ""
      }`}
      ref={menuRef}
    >
      <div className="navbar__inner container">

        {/* Logo */}
        <a
          className="navbar__logo"
          href="#home"
          onClick={() => handleNavClick("#home")}
        >
          <span className="navbar__logo-bracket">&lt;</span>

          <span className="navbar__logo-name">
            Dev
          </span>

          <span className="navbar__logo-accent">
            Portfolio
          </span>

          <span className="navbar__logo-bracket">
            /&gt;
          </span>
        </a>

        {/* Desktop Links */}
        <nav
          className="navbar__links"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__link${
                activeLink === link.href
                  ? " navbar__link--active"
                  : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
            >
              {link.label}

              <span className="navbar__link-underline" />
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <a
          href="#contact"
          className="btn btn--outline navbar__cta"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#contact");
          }}
        >
          Hire Me
        </a>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${
            menuOpen
              ? " navbar__hamburger--open"
              : ""
          }`}
          aria-label="Toggle menu"
          onClick={() =>
            setMenuOpen((prev) => !prev)
          }
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        className={`navbar__mobile${
          menuOpen
            ? " navbar__mobile--open"
            : ""
        }`}
        aria-label="Mobile navigation"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`navbar__mobile-link${
              activeLink === link.href
                ? " navbar__mobile-link--active"
                : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(link.href);
            }}
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contact"
          className="btn btn--primary navbar__mobile-cta"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#contact");
          }}
        >
          Hire Me
        </a>
      </nav>
    </header>
  );
}