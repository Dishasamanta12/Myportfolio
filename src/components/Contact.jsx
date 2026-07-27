import emailjs from "@emailjs/browser";
import { useEffect, useRef, useState } from "react";

const CONTACT_INFO = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: "Email",
    value: "dishasamanta10@gmail.com",
    href: "mailto:dishasamanta10@gmail.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: "Phone",
    value: "+91 8218803705",
    href: "tel:+91 8218803705",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Location",
    value: "Uttrakhand, India",
    href: "https://maps.google.com",
  },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Dishasamanta12",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },

  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/dishasamanta" ,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z"/>
      </svg>
    ),
  },

  {
    label: "Instagram",
    href: "https://www.instagram.com/dishaaa_057/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        width="18"
        height="18"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const sectionRef = useRef(null);

  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
    /* ── Scroll reveal ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
          }
        }),
      { threshold: 0.12 }
    );

    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  /* ── Validation ── */
  const validate = () => {
    const errs = {};

    if (!form.name.trim()) {
      errs.name = "Name is required";
    }

    if (!form.email.trim()) {
      errs.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = "Enter a valid email";
    }

    if (!form.subject.trim()) {
      errs.subject = "Subject is required";
    }

    if (!form.message.trim()) {
      errs.message = "Message is required";
    }

    return errs;
  };

  /* ── Submit handler ── */
  const handleSubmit = async (e) => {
  e.preventDefault();

  const errs = validate();

  if (Object.keys(errs).length) {
    setErrors(errs);
    return;
  }

  setErrors({});
  setStatus("sending");

  try {
    await emailjs.send(
      "service_569sszq",
      "template_c15qtqp",
      {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      },
      "bHD3q1zsK4Jwd1T3u"
    );

    setStatus("success");
    setForm(INITIAL_FORM);

    setTimeout(() => {
      setStatus("idle");
    }, 4000);

  } catch (error) {
    console.error(error);
    setStatus("error");
  }
};

  const handleChange = e => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  return (
    <section
      id="contact"
      className="contact section"
      ref={sectionRef}
    >
      {/* Background blob */}
      <div className="contact__blob" />

      <div className="container">

        {/* ── Section Header ── */}
        <div className="section__header reveal">
          <p className="section__tag">Get In Touch</p>

          <h2 className="section__title">
            Contact <span className="text-accent">Me</span>
          </h2>

          <div className="section__divider" />

          <p className="section__subtitle reveal delay-1">
            Have a project in mind or just want to say hello?
            I'd love to hear from you.
            Let's create something amazing together.
          </p>
        </div>

        <div className="contact__grid">

          {/* ── Left: Info Panel ── */}
          <div className="contact__info reveal reveal--left">

            <div className="contact__info-cards">
              {CONTACT_INFO.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target={
                    item.label === "Location"
                      ? "_blank"
                      : undefined
                  }
                  rel="noreferrer"
                  className="contact__info-card glass-card"
                >
                  <div className="contact__info-icon">
                    {item.icon}
                  </div>

                  <div>
                    <p className="contact__info-label">
                      {item.label}
                    </p>

                    <p className="contact__info-value">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
                        {/* ── Social Links ── */}
            <div className="contact__socials">
              <p className="contact__socials-label">
                Follow me on
              </p>

              <div className="contact__socials-row">
                {SOCIALS.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="contact__social-btn"
                    aria-label={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="contact__availability glass-card">
              <span className="contact__availability-dot" />

              <div>
                <p className="contact__availability-title">
                  Available for Work
                </p>

                <p className="contact__availability-sub">
                  Open to freelance and full-time opportunities
                </p>
              </div>
            </div>
          </div>

          {/* ── Right: Contact Form ── */}
          <div className="contact__form-wrap reveal reveal--right delay-1">
            <form
              className="contact__form glass-card"
              onSubmit={handleSubmit}
              noValidate
            >
              <h3 className="contact__form-title">
                Send a Message
              </h3>

              {/* Row: Name + Email */}
              <div className="contact__form-row">

                <div
                  className={`contact__field${
                    errors.name ? " contact__field--error" : ""
                  }`}
                >
                  <label
                    className="contact__label"
                    htmlFor="name"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="contact__input"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                  />

                  {errors.name && (
                    <span className="contact__error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div
                  className={`contact__field${
                    errors.email ? " contact__field--error" : ""
                  }`}
                >
                  <label
                    className="contact__label"
                    htmlFor="email"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="contact__input"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />

                  {errors.email && (
                    <span className="contact__error">
                      {errors.email}
                    </span>
                  )}
                </div>

              </div>

              {/* Subject */}
              <div
                className={`contact__field${
                  errors.subject ? " contact__field--error" : ""
                }`}
              >
                <label
                  className="contact__label"
                  htmlFor="subject"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="contact__input"
                  placeholder="Project Inquiry"
                  value={form.subject}
                  onChange={handleChange}
                />

                {errors.subject && (
                  <span className="contact__error">
                    {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div
                className={`contact__field${
                  errors.message ? " contact__field--error" : ""
                }`}
              >
                <label
                  className="contact__label"
                  htmlFor="message"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  className="contact__input contact__textarea"
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                />
                                {errors.message && (
                  <span className="contact__error">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className={`btn btn--primary btn--full btn--ripple contact__submit${
                  status === "sending" ? " btn--loading" : ""
                }`}
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  <>
                    <span className="contact__spinner" />
                    Sending...
                  </>
                ) : status === "success" ? (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      width="18"
                      height="18"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>

                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      width="18"
                      height="18"
                    >
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="contact__success-msg">
                  Thanks for reaching out! I'll get back to you within 24
                  hours.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}