import React, { useEffect, useRef, useState } from 'react';
import {
  profile,
  projects,
  skillGroups,
  normalizePath,
  projectPath,
  resolveProject,
  liveApps,
} from './data/site.js';
import { Icon } from './components/Icon.jsx';

function External({ href, children, className = '', 'aria-label': ariaLabel, ...rest }) {
  const label = ariaLabel ? `${ariaLabel} (opens in a new tab)` : undefined;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
      {...rest}
    >
      {children}
      {!ariaLabel && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
function SocialLinks() {
  return (
    <div className="social-links">
      <External href={profile.github} aria-label="GitHub">
        <Icon name="github" />
      </External>
      <External href={profile.linkedin} aria-label="LinkedIn">
        <Icon name="linkedin" />
      </External>
      <a href={`mailto:${profile.email}`} aria-label="Email Giridhar">
        <Icon name="mail" />
      </a>
    </div>
  );
}

function Header({ home, livePage }) {
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState('dark');
  const headerRef = useRef(null);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'dark');
  }, []);

  useEffect(() => {
    if (!menu) return undefined;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      const focusInside = headerRef.current?.contains(document.activeElement);
      setMenu(false);
      if (focusInside) menuToggleRef.current?.focus();
    };
    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setMenu(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menu]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'light' ? '#f7f9fc' : '#0c1017');
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {}
  }

  const links = [
    ['Projects', 'projects'],
    ['About', 'about'],
    ['Skills', 'skills'],
  ];
  return (
    <header className="header" ref={headerRef}>
      <div className="container header-inner">
        <a href="/" className="brand" aria-label={`${profile.shortName} home`}>
          <span className="brand-symbol" aria-hidden="true">
            gr<span>.</span>
          </span>
          <span>{profile.shortName}</span>
        </a>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={menu ? 'nav is-open' : 'nav'}
        >
          {links.map(([label, id]) => (
            <a key={id} href={`${home ? '' : '/'}#${id}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
          <a
            href="/links/"
            aria-current={livePage ? 'page' : undefined}
            onClick={() => setMenu(false)}
          >
            Live apps
          </a>
          <a
            href={`${home ? '' : '/'}#contact`}
            className="nav-contact"
            onClick={() => setMenu(false)}
          >
            Get in touch <Icon name="external" />
          </a>
        </nav>
        <div className="header-controls">
          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            ref={menuToggleRef}
            type="button"
            className="icon-button menu-toggle"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-controls="main-navigation"
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
          >
            <Icon name={menu ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
function SectionTitle({ number, kicker, title, description, titleId }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number}</span>
          {kicker}
        </p>
        <h2 id={titleId}>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
function Chips({ items }) {
  return (
    <ul className="chips" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Hero() {
  const featured = projects[0];
  return (
    <section className="hero container" aria-labelledby="hero-heading">
      <div className="hero-main">
        <p className="eyebrow hero-eyebrow">
          <span className="status-dot" aria-hidden="true" /> STUDENT DEVELOPER · JNTU ANANTAPUR
        </p>
        <p className="hello">Hi, I’m Giridhar.</p>
        <h1 id="hero-heading">
          Campus placements.
          <br />
          <span>
            Telugu-first
            <br className="hero-break" /> web apps.
          </span>
        </h1>
        <p className="hero-description">
          I’m {profile.name}, a computer science student at {profile.university}. My academic
          projects include a <strong>React, Node.js, and MySQL placement portal</strong> and a{' '}
          <strong>Telugu-first welfare PWA built with Python and Flask.</strong>
        </p>
        <div className="hero-buttons">
          <a className="button button-primary" href="#projects">
            Explore projects <Icon name="arrow" />
          </a>
          <a className="button button-secondary" href={`mailto:${profile.email}`}>
            Let’s connect <Icon name="external" />
          </a>
        </div>
        <div className="hero-footer">
          <SocialLinks />
          <span className="hero-divider" aria-hidden="true" />
          <span>Full stack development & core CS</span>
        </div>
      </div>
      <aside className="hero-aside" aria-label="Featured project">
        <div className="feature-topline">
          <span className="micro-label">ON MY WORKBENCH</span>
          <span className="feature-dot" aria-hidden="true" />
        </div>
        <div className="hero-project-image">
          <img
            src={featured.image}
            width={featured.imageWidth}
            height={featured.imageHeight}
            alt="CPMS student sample workspace"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="feature-info">
          <div>
            <span className="micro-label">FEATURED PROJECT / 01</span>
            <h2>
              Campus Placement
              <br />
              Management System
            </h2>
          </div>
          <a
            href={projectPath(featured)}
            className="circle-link"
            aria-label="Read the CPMS case study"
          >
            <Icon name="external" />
          </a>
        </div>
        <div className="feature-bottom">
          <span>React</span>
          <i aria-hidden="true" />
          <span>Node.js</span>
          <i aria-hidden="true" />
          <span>MySQL</span>
        </div>
        <p className="feature-caption">Actual interface · sample workspace</p>
      </aside>
      <a className="scroll-cue" href="#projects">
        <span className="scroll-line" aria-hidden="true" /> SELECTED WORK BELOW <Icon name="down" />
      </a>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card project-${project.slug}`}>
      <a
        href={projectPath(project)}
        className="project-image-link"
        aria-label={`Read ${project.name} case study`}
      >
        <div className="project-image">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
          />
          <span className="image-open" aria-hidden="true">
            <Icon name="external" />
          </span>
        </div>
      </a>
      <div className="project-body">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>ACADEMIC PROJECT / {project.index}</span>
        </div>
        <h3>
          <a href={projectPath(project)}>{project.shortName}</a>
        </h3>
        <p>{project.summary}</p>
        <Chips items={project.stack} />
        <div className="project-actions">
          <a href={projectPath(project)}>
            Read case study <Icon name="arrow" />
          </a>
          {project.demo && (
            <External href={project.demo} className="demo-link">
              Try hosted app <Icon name="external" />
            </External>
          )}
          <External href={project.source} className="source-link">
            <Icon name="github" />
            Source code
          </External>
        </div>
      </div>
    </article>
  );
}
function SelectedProjects() {
  const [filter, setFilter] = useState('All projects');
  const shown = projects.filter((p) => filter === 'All projects' || p.category === filter);
  return (
    <section className="section container" id="projects" aria-labelledby="projects-heading">
      <SectionTitle
        number="01"
        kicker="SELECTED PROJECTS"
        titleId="projects-heading"
        title={
          <>
            Built to understand.
            <br />
            <span className="muted-heading">Made to work.</span>
          </>
        }
        description="Selected academic projects. Different problems, different tools, and something learned from each."
      />
      <div className="project-filter" role="group" aria-label="Filter projects">
        {['All projects', ...new Set(projects.map((project) => project.category))].map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={filter === item ? 'active' : ''}
          >
            {item}
            {item === 'All projects' && <span>{String(projects.length).padStart(2, '0')}</span>}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
      </p>
      <div className={`projects-grid ${filter === 'All projects' ? 'all-projects' : ''}`}>
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      <div className="section-footnote">
        <span>Each case study covers the implementation and its limits.</span>
        <a href="/links/">
          Try all live apps <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div className="about-main">
          <p className="eyebrow">
            <span>02</span>ABOUT ME
          </p>
          <h2 id="about-heading">
            Curious about the interface.
            <br />
            <span className="muted-heading">Interested in the system.</span>
          </h2>
          <p className="about-lead">
            I’m {profile.name}, a B.Tech computer science student at {profile.university}.
          </p>
          <p>
            For SmartGovAI, I was the primary developer. I implemented the interface, backend,
            offline support, AI integration, and testing workflow using AI coding tools throughout
            development.
          </p>
          <p>
            My current work spans full stack web development, Python applications, and Java
            networking. Alongside projects, I’m building stronger foundations in data structures,
            algorithms, and core computer science while preparing for GATE CSE.
          </p>
          <External className="inline-link" href={profile.leetcode}>
            Follow my problem-solving practice <Icon name="external" />
          </External>
        </div>
        <div className="about-notes">
          <div className="note-card">
            <div className="note-heading">
              <Icon name="book" />
              <span>EDUCATION</span>
            </div>
            <h3>{profile.education}</h3>
            <p>{profile.university}</p>
            <span className="note-status">
              <span className="status-dot" aria-hidden="true" />
              Currently studying
            </span>
          </div>
          <div className="note-card focus-card">
            <div className="note-heading">
              <Icon name="code" />
              <span>WHAT I’M FOCUSING ON</span>
            </div>
            <ul>
              <li>Building complete applications</li>
              <li>Writing clearer, maintainable code</li>
              <li>DSA and core CS fundamentals</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
function Skills() {
  return (
    <section className="section container" id="skills" aria-labelledby="skills-heading">
      <SectionTitle
        number="03"
        kicker="SKILLS & TOOLS"
        titleId="skills-heading"
        title={
          <>
            The stack behind
            <br />
            <span className="muted-heading">the projects.</span>
          </>
        }
        description="Technologies I use in my projects and foundations I’m actively strengthening."
      />
      <div className="skills-grid">
        {skillGroups.map((g) => (
          <article className="skill-card" key={g.title}>
            <span className="skill-icon">
              <Icon name={g.icon} />
            </span>
            <h3>{g.title}</h3>
            <Chips items={g.items} />
            <a className="skill-proof" href={g.href}>
              {g.proof}
              <Icon name="external" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [copyState, setCopyState] = useState('idle');
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyEmail() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      copied = true;
    } catch {
      const f = document.createElement('textarea');
      f.value = profile.email;
      f.readOnly = true;
      f.className = 'clipboard-field';
      document.body.append(f);
      f.select();
      try {
        copied = document.execCommand('copy');
      } catch {}
      f.remove();
    }
    setCopyState(copied ? 'copied' : 'manual');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyState('idle'), 5000);
  }
  return (
    <section className="contact-section container" id="contact" aria-labelledby="contact-heading">
      <div className="contact-panel">
        <div>
          <p className="eyebrow">
            <span>04</span>CONTACT
          </p>
          <h2 id="contact-heading">
            Have something
            <br />
            <span>in mind?</span>
          </h2>
          <p>
            A project idea, a technical question, or a chance to learn.
            <br className="desktop-only" />
            I’d be glad to hear from you.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
            <Icon name="external" />
          </a>
        </div>
        <div className="contact-side">
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            Send an email <Icon name="mail" />
          </a>
          <button type="button" className="copy-button" onClick={copyEmail}>
            <Icon name={copyState === 'copied' ? 'check' : 'copy'} />
            {copyState === 'copied' ? 'Email copied' : 'Copy email address'}
          </button>
          <p className="copy-status" role="status" aria-live="polite" aria-atomic="true">
            {copyState === 'manual'
              ? 'Copy is unavailable here. Select the email address to copy it.'
              : copyState === 'copied'
                ? 'Copied to clipboard.'
                : ''}
          </p>
          <div className="contact-social">
            <External href={profile.github}>
              <Icon name="github" />
              GitHub
              <Icon name="external" />
            </External>
            <External href={profile.linkedin}>
              <Icon name="linkedin" />
              LinkedIn
              <Icon name="external" />
            </External>
          </div>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="footer container">
      <div>
        <a href="/" className="footer-name">
          {profile.name}
          <span>.</span>
        </a>
        <p>Student developer. Always a work in progress.</p>
      </div>
      <div className="footer-right">
        <span>
          Built with React · <span suppressHydrationWarning>{new Date().getFullYear()}</span>
        </span>
        <a href="#main">
          Back to top
          <Icon name="down" />
        </a>
      </div>
    </footer>
  );
}

function ProjectPage({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main id="main" className="case-page" tabIndex={-1}>
      <div className="container">
        <a className="back-link" href="/#projects">
          <Icon name="arrow" />
          All projects
        </a>
        <div className="case-header">
          <p className="eyebrow">
            <span>{project.index}</span>
            {project.category.toUpperCase()} · ACADEMIC PROJECT
          </p>
          <h1>{project.name}</h1>
          <p className="case-tagline">{project.tagline}</p>
          {project.role && (
            <p className="project-role">
              <strong>My role: {project.role}</strong>
              {project.developmentApproach && <span>{project.developmentApproach}</span>}
            </p>
          )}
          <Chips items={project.stack} />
          <div className="case-actions">
            {project.demo && (
              <External href={project.demo} className="button button-primary">
                Try hosted app <Icon name="external" />
              </External>
            )}
            <External href={project.source} className="button button-secondary">
              <Icon name="github" />
              Explore source code
              <Icon name="external" />
            </External>
          </div>
        </div>
        <figure className={`case-figure figure-${project.slug}`}>
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            decoding="async"
          />
          <figcaption>{project.imageCaption}</figcaption>
        </figure>
        <div className="case-content">
          <aside className="case-toc" aria-label="Case study navigation">
            <span className="micro-label">IN THIS PROJECT</span>
            {project.contribution && <a href="#my-role">My role</a>}
            <a href="#overview">Overview</a>
            <a href="#architecture">Architecture</a>
            <a href="#decisions">Technical decisions</a>
            <a href="#scope">Scope & limitations</a>
            <a href="#run">Explore the project</a>
          </aside>
          <div className="case-prose">
            {project.contribution && (
              <section id="my-role" aria-labelledby="my-role-heading">
                <p className="eyebrow">OWNERSHIP & DEVELOPMENT APPROACH</p>
                <h2 id="my-role-heading">My role</h2>
                <p>{project.contribution}</p>
              </section>
            )}
            <section id="overview" aria-labelledby="overview-heading">
              <p className="eyebrow">THE PROBLEM & IMPLEMENTATION</p>
              <h2 id="overview-heading">Overview</h2>
              <p>{project.overview}</p>
              <p>{project.implementation}</p>
              <h3>Core workflows</h3>
              <ul>
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
            <section id="architecture" aria-labelledby="architecture-heading">
              <p className="eyebrow">HOW THE PIECES CONNECT</p>
              <h2 id="architecture-heading">Architecture</h2>
              <div className="architecture-steps">
                {project.architecture.map((step, i) => (
                  <React.Fragment key={step.title}>
                    <div>
                      <span className="micro-label">{step.title}</span>
                      <h3>{step.value}</h3>
                      <p>{step.detail}</p>
                    </div>
                    {i < project.architecture.length - 1 && <Icon name="arrow" />}
                  </React.Fragment>
                ))}
              </div>
              <Chips items={project.concepts} />
            </section>
            <section id="decisions" aria-labelledby="decisions-heading">
              <p className="eyebrow">UNDER THE HOOD</p>
              <h2 id="decisions-heading">Technical decisions</h2>
              {project.decisions.map((d, i) => (
                <article className="decision" key={d.title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                </article>
              ))}
            </section>
            <section id="scope" aria-labelledby="scope-heading">
              <p className="eyebrow">WHAT THIS PROJECT CLAIMS</p>
              <h2 id="scope-heading">Scope & limitations</h2>
              <div className="scope-note">
                <p>{project.limitations}</p>
              </div>
            </section>
            <section id="run" aria-labelledby="run-heading">
              <p className="eyebrow">TAKE A CLOSER LOOK</p>
              <h2 id="run-heading">Explore the project</h2>
              <ol>
                {project.setup.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <p className="small-note">
                {project.demo
                  ? 'Try the hosted application, or use the repository README for local setup commands and configuration.'
                  : 'Use the repository README for current commands and configuration. Source is linked below; a public hosted application demo is not claimed.'}
              </p>
              <div className="case-actions">
                {project.demo && (
                  <External href={project.demo} className="button button-primary">
                    Try hosted app <Icon name="external" />
                  </External>
                )}
                <External href={project.source} className="button button-secondary">
                  Open repository <Icon name="external" />
                </External>
              </div>
            </section>
          </div>
        </div>
        <a className="next-project" href={projectPath(next)}>
          <div>
            <span className="micro-label">NEXT PROJECT</span>
            <h2>{next.name}</h2>
          </div>
          <Icon name="arrow" />
        </a>
      </div>
    </main>
  );
}
function LiveAppsPage() {
  return (
    <main id="main" className="live-page container" tabIndex={-1}>
      <a className="back-link" href="/">
        <Icon name="arrow" />
        Back to the portfolio
      </a>
      <header className="live-heading">
        <p className="eyebrow">
          <span>PLAY / EXPLORE</span>PROJECT DIRECTORY
        </p>
        <h1>
          Less reading.
          <br />
          <span className="muted-heading">More trying.</span>
        </h1>
        <p>
          Open an application, explore a sample workflow, or inspect the source. Each project
          explains what runs online and what stays in your browser.
        </p>
      </header>
      <div className="live-grid">
        {liveApps.map((app, index) => (
          <article className="live-card" key={app.name}>
            <div className="live-card-top">
              <span className="micro-label">{app.category}</span>
              <span className="live-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h2>{app.name}</h2>
            <p className="live-description">{app.description}</p>
            <Chips items={app.stack} />
            <p className="live-note">{app.note}</p>
            <div className="live-actions">
              <External href={app.url} className="button button-primary">
                Open app <Icon name="external" />
              </External>
              {app.source && (
                <External href={app.source} className="inline-link">
                  <Icon name="github" />
                  {app.sourceLabel || 'Source code'}
                </External>
              )}
            </div>
          </article>
        ))}
      </div>
      <aside className="local-project-note">
        <div>
          <p className="eyebrow">RUN LOCALLY</p>
          <h2>RemoteFS</h2>
          <p>
            A Java RMI file-system project for a local network. Read the case study for its
            architecture and setup.
          </p>
        </div>
        <a href="/projects/remotefs/" className="button button-secondary">
          Read case study <Icon name="arrow" />
        </a>
      </aside>
      <p className="directory-footnote">
        Academic projects and experiments. SmartGovAI is an independent prototype, not an official
        government service. Availability can depend on the hosting provider.
      </p>
    </main>
  );
}
function NotFound() {
  return (
    <main id="main" className="not-found container" tabIndex={-1}>
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>
        This page took
        <br />a different path.
      </h1>
      <p>The link may have moved. The projects are still here.</p>
      <a className="button button-primary" href="/">
        Back to the portfolio
        <Icon name="arrow" />
      </a>
    </main>
  );
}
export function App({ path = '/' }) {
  const normalized = normalizePath(path);
  const home = normalized === '/';
  const livePage = normalized === '/links';
  const project = resolveProject(normalized);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header home={home} livePage={livePage} />
      {home ? (
        <main id="main" tabIndex={-1}>
          <Hero />
          <SelectedProjects />
          <About />
          <Skills />
          <Contact />
        </main>
      ) : livePage ? (
        <LiveAppsPage />
      ) : project ? (
        <ProjectPage project={project} />
      ) : (
        <NotFound />
      )}
      <Footer />
    </>
  );
}
