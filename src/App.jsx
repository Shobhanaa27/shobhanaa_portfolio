import { useEffect, useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaExternalLinkAlt,
  FaArrowUp,
  FaAward,
  FaCertificate,
  FaSun,
  FaMoon,
} from "react-icons/fa";
import {
  profile,
  education,
  aboutPoints,
  skills,
  projects,
  experience,
  certifications,
  achievements,
  navLinks,
} from "./data";

const id = (s) => s.toLowerCase();

function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del && text === word) return setDel(true);
        if (del && text === "") {
          setDel(false);
          return setI(i + 1);
        }
        setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      },
      !del && text === word ? 1400 : del ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [text, del, i, words]);

  return text;
}

function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(id(l));
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return active;
}

function Navbar({ active, theme, toggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#home" className="logo">
          {profile.name}
        </a>

        <div className="nav-right">
          <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Primary">
            {navLinks.map((l) => (
              <a
                key={l}
                href={`#${id(l)}`}
                className={active === id(l) ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {l}
              </a>
            ))}
          </nav>

          <button
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "dark" ? <FaMoon /> : <FaSun />}
          </button>

          <button
            className="menu-btn"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Social() {
  return (
    <div className="social">
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <FaGithub />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <FaLinkedin />
      </a>
      <a href={`mailto:${profile.email}`} aria-label="Email">
        <FaEnvelope />
      </a>
    </div>
  );
}

function Hero() {
  const typed = useTyping(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-text">
          <span className="badge">Open to software engineering roles</span>
          <h1>{profile.name}</h1>
          <p className="typing" aria-live="off">
            {typed}
            <span className="cursor" />
          </p>
          <p className="lead">{profile.intro}</p>
          <div className="btn-row">
            <a className="btn btn-primary" href="#projects">
              View My Projects
            </a>
            <a className="btn btn-outline" href="#contact">
              Get in Touch
            </a>
          </div>
          <Social />
        </div>
      </div>
    </section>
  );
}

const Section = ({ name, title, subtitle, children }) => (
  <section id={name} className="section">
    <div className="container">
      <div className="section-head">
        <h2>{title}</h2>
        {subtitle && <p className="muted sub">{subtitle}</p>}
      </div>
      {children}
    </div>
  </section>
);

function About() {
  return (
    <Section name="about" title="About">
      <div className="about-grid">
        <div>
          <p className="lead">{profile.summary}</p>
          <ul className="ticks">
            {aboutPoints.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <aside className="card edu">
          <span className="eyebrow">Academic Background</span>
          <h3>Education</h3>
          <div className="edu-list">
            {education.map((item) => (
              <div className="edu-item" key={item.degree}>
                <p className="strong">{item.degree}</p>
                <p className="edu-inst">{item.institution}</p>
                <div className="edu-meta">
                  <span className="muted">{item.period}</span>
                  <span className="chip">{item.score}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </Section>
  );
}

const Skills = () => (
  <Section name="skills" title="Technical Skills" subtitle="Core technologies, frameworks, and tools I work with.">
    <div className="grid grid-3">
      {Object.entries(skills).map(([cat, items]) => (
        <div className="card" key={cat}>
          <h3>{cat}</h3>
          <div className="chips">
            {items.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

const Projects = () => (
  <Section name="projects" title="Projects" subtitle="Academic and full-stack software applications I have built.">
    <div className="grid grid-2">
      {projects.map((p) => (
        <article className="card project" key={p.title}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <ul className="ticks">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="chips">
            {p.tech.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
          {(p.github || p.demo) && (
            <div className="btn-row push">
              {p.github && (
                <a className="btn btn-outline btn-sm" href={p.github} target="_blank" rel="noreferrer">
                  <FaGithub /> GitHub
                </a>
              )}
              {p.demo && (
                <a className="btn btn-primary btn-sm" href={p.demo} target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  </Section>
);

const Experience = () => (
  <Section name="experience" title="Experience & Internships">
    <div className="timeline">
      {experience.map((e) => (
        <div className="card tl-item" key={e.org}>
          <div className="tl-head">
            <div>
              <h3>{e.org}</h3>
              <p className="strong role-title">{e.role}</p>
            </div>
            <div className="meta">
              <span>{e.period}</span>
              <span className="chip">{e.mode}</span>
            </div>
          </div>
          <ul className="ticks">
            {e.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

const Certifications = () => (
  <Section name="certifications" title="Certifications">
    <div className="grid grid-3">
      {certifications.map((c) => (
        <div className="card cert" key={c.name}>
          <FaCertificate className="icon" />
          <div>
            <h3>{c.name}</h3>
            {c.detail && <p className="muted">{c.detail}</p>}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

const Achievements = () => (
  <Section name="achievements" title="Achievements">
    <div className="grid grid-3">
      {achievements.map((a) => (
        <div className={`card ach ${a.featured ? "featured" : ""}`} key={a.title}>
          <FaAward className="icon" />
          <div>
            <h3>{a.title}</h3>
            <p className="muted">{a.detail}</p>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

function Contact() {
  return (
    <Section name="contact" title="Get in Touch" subtitle="Open to software developer roles and engineering opportunities.">
      <div className="contact-cards">
        <a className="card contact-card" href={`mailto:${profile.email}`}>
          <FaEnvelope className="icon" />
          <div>
            <span className="eyebrow">Email</span>
            <p className="strong">{profile.email}</p>
          </div>
        </a>

        <a className="card contact-card" href={profile.linkedin} target="_blank" rel="noreferrer">
          <FaLinkedin className="icon" />
          <div>
            <span className="eyebrow">LinkedIn</span>
            <p className="strong">Connect on LinkedIn</p>
          </div>
        </a>

        <a className="card contact-card" href={profile.github} target="_blank" rel="noreferrer">
          <FaGithub className="icon" />
          <div>
            <span className="eyebrow">GitHub</span>
            <p className="strong">Explore Repositories</p>
          </div>
        </a>
      </div>
    </Section>
  );
}

const Footer = () => (
  <footer className="footer">
    <div className="container foot-inner">
      <div>
        <strong>{profile.name}</strong>
        <p className="muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
      <nav className="foot-links" aria-label="Footer">
        {navLinks.slice(0, 5).map((l) => (
          <a key={l} href={`#${id(l)}`}>
            {l}
          </a>
        ))}
      </nav>
      <Social />
      <a className="top" href="#home" aria-label="Back to top">
        <FaArrowUp />
      </a>
    </div>
  </footer>
);

export default function App() {
  const active = useActiveSection();
  const [theme, setTheme] = useState(() =>"dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <>
      <Navbar active={active} theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}