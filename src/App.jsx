import { useEffect } from "react";

const projects = [
  {
    title: "Intelligent Browser Agents",
    stack: "Python, FastAPI, WebSockets, Gemini API, Docker, ChromaDB",
    summary:
      "An AI automation system built for browser-based task execution with multi-agent orchestration, real-time communication, and human-in-the-loop clarification.",
    href: "https://browseragents.net",
    featured: true,
    points: [
      "Designed and implemented a multi-agent AI system for automating web tasks using LLM-driven decision making.",
      "Built orchestration, execution, verification, and fallback agents to improve reliability.",
      "Developed a human-in-the-loop clarification system based on confidence thresholds.",
      "Implemented real-time communication with WebSockets and integrated Gemini for reasoning workflows."
    ]
  },
  {
    title: "PL/0 Compiler",
    stack: "C, Git, Systems Programming • 2024",
    points: [
      "Designed and implemented a fully functional compiler for the PL/0 programming language.",
      "Included lexical analysis, parsing, and code generation.",
      "Converted source code into intermediate representations to streamline debugging and iteration.",
      "Executed structured testing and validation with sample PL/0 programs.",
      "Collaborated with peers using Git and clean coding standards to maintain a high-quality codebase."
    ]
  },
  {
    title: "Contact Manager Development Project",
    stack: "JavaScript, HTML/CSS, DigitalOcean, Database Integration",
    points: [
      "Built a full-stack web application for account creation and secure contact management.",
      "Connected frontend logic to a DigitalOcean-hosted backend database for authentication and persistence.",
      "Designed a responsive, galaxy-themed interface focused on usability.",
      "Ensured user data remained securely isolated with access-control and data-security principles in mind."
    ]
  }
];

const skillGroups = [
  { title: "Languages", body: "Python, C, Java, JavaScript, SQL" },
  { title: "Frameworks & Tools", body: "FastAPI, Git, Docker, Linux, REST APIs, WebSockets" },
  { title: "Databases", body: "MySQL, ChromaDB" },
  { title: "Core Concepts", body: "Data Structures, Algorithms, Systems Programming, OOP, API Design" },
  { title: "AI / ML", body: "LLMs, Prompt Engineering, Agent Architectures, RAG Systems" },
  { title: "Focus Areas", body: "Backend development, orchestration systems, reliability, scalable architecture" }
];

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-shell">
      <header className="hero" id="top">
        <nav className="topbar">
          <a className="brand" href="#top">
            DK
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow">Computer Science Student • Backend + AI Systems</p>
            <h1>Dylan Kuneman</h1>
            <p className="hero-text">
              Motivated Computer Science student with strong foundations in software
              engineering, systems programming, and backend development. I build
              compilers, full-stack applications, and agent-driven AI systems with a
              focus on reliability, scalability, and real-world usefulness.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                View Projects
              </a>
              <a className="button secondary" href="mailto:DylanKuneman04@gmail.com">
                Email Me
              </a>
            </div>
          </div>

          <aside className="hero-card reveal delay-1">
            <div className="stat-block">
              <span className="stat-label">Location</span>
              <strong>Winter Garden, FL</strong>
            </div>
            <div className="stat-block">
              <span className="stat-label">Education</span>
              <strong>B.S. Computer Science, UCF</strong>
            </div>
            <div className="stat-block">
              <span className="stat-label">Graduation</span>
              <strong>Spring 2026</strong>
            </div>
            <div className="stat-block">
              <span className="stat-label">Email</span>
              <a href="mailto:DylanKuneman04@gmail.com">DylanKuneman04@gmail.com</a>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section className="section reveal" id="about">
          <div className="section-heading">
            <p className="section-kicker">About</p>
            <h2>Engineering across AI, backend systems, and low-level software</h2>
          </div>
          <div className="about-grid">
            <p>
              My work centers on designing scalable systems, developing reliable
              software, and using modern technologies such as large language models
              and agent-based architectures to solve practical problems.
            </p>
            <p>
              I&apos;m comfortable working across Python, C, Java, and JavaScript, and
              I enjoy moving between systems thinking, API design, orchestration
              logic, and product-minded implementation.
            </p>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading reveal">
            <p className="section-kicker">Projects</p>
            <h2>Selected work from my resume</h2>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <article
                className={`project-card${project.featured ? " feature" : ""} reveal${index === 1 ? " delay-1" : ""}${index === 2 ? " delay-2" : ""}`}
                key={project.title}
              >
                {project.featured ? (
                  <div className="project-topline">
                    <span className="project-badge">Featured</span>
                    <a
                      className="project-link"
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      browseragents.net
                    </a>
                  </div>
                ) : null}

                <h3>{project.title}</h3>
                <p className="stack">{project.stack}</p>
                {project.summary ? (
                  <p className="project-summary">{project.summary}</p>
                ) : null}
                <ul className={`project-points${project.featured ? "" : " compact"}`}>
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading reveal">
            <p className="section-kicker">Skills</p>
            <h2>Tools and technologies I work with</h2>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article
                className={`skill-card reveal${index % 3 === 1 ? " delay-1" : ""}${index % 3 === 2 ? " delay-2" : ""}`}
                key={group.title}
              >
                <h3>{group.title}</h3>
                <p>{group.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact reveal" id="contact">
          <div className="section-heading">
            <p className="section-kicker">Contact</p>
            <h2>Let&apos;s build something ambitious</h2>
          </div>
          <p>
            I&apos;m interested in software engineering, backend systems, AI
            platforms, and projects where strong engineering fundamentals matter.
          </p>
          <div className="contact-actions">
            <a className="button primary" href="mailto:DylanKuneman04@gmail.com">
              DylanKuneman04@gmail.com
            </a>
            <a
              className="button secondary"
              href="https://browseragents.net"
              target="_blank"
              rel="noreferrer"
            >
              Visit Intelligent Browser Agents
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
