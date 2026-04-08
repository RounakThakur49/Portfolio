import { useEffect } from 'react';
import './App.css';
import profilePhoto from './assets-profile.jpeg';

const experience = [
  {
    role: 'Project Intern',
    company: 'Ardent Computech Pvt. Limited',
    period: 'July 2025 - September 2025',
    stack: 'Java, JSP/Servlets, JDBC, HTML, CSS, MySQL',
    points: [
      'Built and maintained a hotel booking platform with separate user and admin flows, room availability tracking, and booking cancellation workflows.',
      'Handled CRUD operations, session management, form validation, and deployment on Apache Tomcat for secure and reliable performance.',
    ],
  },
];

const projects = [
  {
    name: 'Fix My City',
    period: 'July 2025 - Present',
    stack: 'Node.js, MongoDB, CNN',
    summary:
      'A civic issue reporting platform for web and Android that supports issue submission, tracking, admin workflows, and machine-learning-assisted classification.',
  },
  {
    name: 'Online Hotel Management System',
    period: 'July 2025 - September 2025',
    stack: 'Java, JSP/Servlets, JDBC, HTML, CSS, MySQL',
    summary:
      'A booking management system with user and admin modules, room management, booking workflows, and relational database integration.',
  },
  {
    name: 'DRD Bikers',
    period: 'June 2024 - September 2024',
    stack: 'HTML, CSS, JavaScript, PHP',
    summary:
      'A second-hand bike resale platform with authentication, dynamic listings, search and filtering, and database-driven CRUD workflows.',
  },
];

const skillGroups = [
  {
    title: 'Languages',
    items: ['Java', 'JavaScript', 'C', 'HTML', 'CSS'],
  },
  {
    title: 'Web',
    items: ['JSP', 'Servlets', 'React.js'],
  },
  {
    title: 'Databases',
    items: ['MySQL', 'Oracle', 'MongoDB', 'JDBC'],
  },
  {
    title: 'Foundations',
    items: ['Data Structures', 'Algorithms', 'Full-Stack Basics', 'GitHub'],
  },
];

const education = [
  {
    school: 'Techno Engineering College Banipur',
    detail: 'B.Tech in Computer Science',
    meta: '2023 - 2026',
    highlight: 'CGPA: 7.9 up to 7th semester',
  },
  {
    school: 'A.J.C Bose Polytechnic',
    detail: 'Diploma in Mechanical Engineering',
    meta: '2019 - 2022',
    highlight: '77.3%',
  },
  {
    school: 'Ashokenagar Boys Secondary School (H.S)',
    detail: 'Higher Secondary',
    meta: '2019',
    highlight: '64.8%',
  },
];

const heroTags = ['Java Full-Stack', 'Database Systems', 'Responsive Interfaces'];

const heroStats = [
  {
    value: '01',
    label: 'Industry internship',
  },
  {
    value: '03',
    label: 'Core projects shipped',
  },
  {
    value: '7.9',
    label: 'Current CGPA',
  },
];

const cvUrl = `${process.env.PUBLIC_URL || ''}/Rounak-Thakur-CV.pdf`;

function App() {
  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll('.reveal'));

    if (!revealItems.length) {
      return undefined;
    }

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-page">
      <div className="ambient-background" aria-hidden="true">
        <span className="glow glow-one" />
        <span className="glow glow-two" />
        <span className="glow glow-three" />
        <span className="grid-fade" />
      </div>

      <header className="topbar glass-nav">
        <div className="brand">
          <span className="brand-mark">RT</span>
          <span>Rounak Thakur</span>
        </div>
        <nav className="nav-links" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="layout">
        <section className="hero panel hero-entry">
          <div className="hero-copy">
            <span className="status-pill">Available for internships and entry-level roles</span>
            <p className="eyebrow">Open to software opportunities</p>
            <h1>Java full-stack developer building practical, database-driven web products.</h1>
            <p className="lead">
              I am Rounak Thakur, a computer science engineering student from West Bengal with hands-on
              experience in Java full-stack development, database-driven applications, and responsive web interfaces.
            </p>

            <div className="hero-tags">
              {heroTags.map((tag) => (
                <span className="micro-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="cta-row">
              <a className="button button-primary" href="#contact">
                Contact me
              </a>
              <a className="button button-secondary" href={cvUrl} target="_blank" rel="noreferrer">
                Download CV
              </a>
            </div>

            <div className="stats-strip" aria-label="Portfolio highlights">
              {heroStats.map((item) => (
                <article className="stat-block" key={item.label}>
                  <strong className="stat-value">{item.value}</strong>
                  <span className="stat-label">{item.label}</span>
                </article>
              ))}
            </div>

            <div className="quick-facts">
              <div>
                <strong>Internship</strong>
                <span>Ardent Computech Pvt. Limited</span>
              </div>
              <div>
                <strong>Primary stack</strong>
                <span>Java, JSP/Servlets, MySQL</span>
              </div>
              <div>
                <strong>Currently learning</strong>
                <span>React.js and MongoDB</span>
              </div>
            </div>
          </div>

          <aside className="hero-card">
            <div className="portrait-shell">
              <div className="portrait-orbit" />
              <div className="portrait-frame">
                <img src={profilePhoto} alt="Rounak Thakur" className="portrait-image" />
              </div>
            </div>
            <p className="card-label">Snapshot</p>
            <h2>Ready to contribute as an SDE</h2>
            <p>
              Focused on backend logic, clean interfaces, and practical products that solve real user problems.
            </p>
            <ul className="contact-list">
              <li>
                <span>Location</span>
                <a href="https://maps.google.com/?q=Ashokenagar%20Maniktala%2C%20West%20Bengal" target="_blank" rel="noreferrer">
                  Ashokenagar, West Bengal
                </a>
              </li>
              <li>
                <span>Email</span>
                <a href="mailto:rounakthakur49@gmail.com">rounakthakur49@gmail.com</a>
              </li>
              <li>
                <span>Phone</span>
                <a href="tel:+917001451653">+91 70014 51653</a>
              </li>
            </ul>
            <div className="availability-note">
              Growing from Java web apps into modern React and Node.js workflows with a strong interest in production software teams.
            </div>
          </aside>
        </section>

        <section className="content-grid">
          <section className="panel section-block reveal" id="about">
            <p className="section-kicker">About</p>
            <h2>Building strong fundamentals, then shipping real systems.</h2>
            <p>
              My work so far combines Java-based full-stack development, database design, and problem solving with DSA.
              I enjoy building practical web applications, especially systems that need structured workflows, user roles,
              and reliable backend behavior.
            </p>
          </section>

          <section className="panel section-block reveal" id="experience">
            <p className="section-kicker">Experience</p>
            <h2>Industry exposure</h2>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-card lift-card" key={item.company}>
                  <div className="timeline-head">
                    <div>
                      <h3>{item.role}</h3>
                      <p>{item.company}</p>
                    </div>
                    <span>{item.period}</span>
                  </div>
                  <p className="stack-line">{item.stack}</p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="panel section-block reveal" id="projects">
            <p className="section-kicker">Projects</p>
            <h2>Selected work</h2>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card lift-card" key={project.name}>
                  <span className="project-period">{project.period}</span>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className="tag-row">
                    {project.stack.split(',').map((tag) => (
                      <span className="tag" key={tag.trim()}>
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="panel split-section reveal" id="skills">
            <div className="section-block">
              <p className="section-kicker">Skills</p>
              <h2>Technical toolkit</h2>
              <div className="skills-grid">
                {skillGroups.map((group) => (
                  <article className="skill-card lift-card" key={group.title}>
                    <h3>{group.title}</h3>
                    <div className="tag-row">
                      {group.items.map((item) => (
                        <span className="tag" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="section-block">
              <p className="section-kicker">Education</p>
              <h2>Academic path</h2>
              <div className="education-list">
                {education.map((item) => (
                  <article className="education-card lift-card" key={item.school}>
                    <div className="timeline-head">
                      <div>
                        <h3>{item.school}</h3>
                        <p>{item.detail}</p>
                      </div>
                      <span>{item.meta}</span>
                    </div>
                    <p className="stack-line">{item.highlight}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="panel contact-panel reveal" id="contact">
            <div>
              <p className="section-kicker">Contact</p>
              <h2>Let&apos;s build something useful together.</h2>
              <p>
                I am looking for internships, entry-level software roles, and opportunities to work on real product teams.
              </p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:rounakthakur49@gmail.com">
                Email me
              </a>
              <a className="button button-secondary" href="https://github.com/RounakThakur49" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a
                className="button button-secondary"
                href="https://www.linkedin.com/in/rounak-thakur-b50724199"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default App;
