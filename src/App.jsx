import React, { useEffect, useRef, useState } from 'react';
import {
  profile,
  projects,
  focusItems,
  skillGroups,
  normalizePath,
  projectPath,
  resolveProject,
  liveApps,
  withBase,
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

function useThemeControl() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'dark');
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'light' ? '#f8fafc' : '#0f172a');
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {}
  }

  return { theme, toggleTheme };
}

function SocialLinks({ theme, toggleTheme }) {
  return (
    <div className="sidebar-bottom">
      <ul className="social-row" aria-label="Social and profile links">
        <li>
          <External href={profile.github} aria-label="GitHub">
            <Icon name="github" />
          </External>
        </li>
        <li>
          <External href={profile.linkedin} aria-label="LinkedIn">
            <Icon name="linkedin" />
          </External>
        </li>
        <li>
          <External href={profile.leetcode} aria-label="LeetCode">
            <Icon name="code" />
          </External>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} aria-label="Email Giridhar">
            <Icon name="mail" />
          </a>
        </li>
      </ul>
      <div className="sidebar-actions">
        <a href={withBase('/resume/')} className="pill-link">
          <Icon name="file" />
          Resume
        </a>
        <button
          type="button"
          className="icon-button theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
      </div>
    </div>
  );
}

const JUMP_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'focus', label: 'Focus & Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

function SplitSidebar({ activeSection, onSelectSection, theme, toggleTheme }) {
  return (
    <header className="split-sidebar">
      <div className="sidebar-top">
        <div className="sidebar-identity">
          <h1>
            <a href={withBase('/')}>{profile.name}</a>
          </h1>
          <h2>Computer Science &amp; Engineering Student</h2>
          <p className="sidebar-tagline">
            I build accessible full-stack web apps, offline-resilient tools, and interactive
            computer science software.
          </p>
        </div>

        <nav className="jump-nav" aria-label="In-page jump links">
          <ul className="jump-list">
            {JUMP_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={isActive ? 'jump-link active' : 'jump-link'}
                    onClick={() => onSelectSection(item.id)}
                  >
                    <span className="jump-indicator" aria-hidden="true" />
                    <span className="jump-text">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mobile-quick-links">
            <a href="#projects">Projects</a>
            <a href="#focus">Focus</a>
            <a href={withBase('/links/')}>Live archive</a>
            <a href={withBase('/resume/')}>Resume</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </div>

      <SocialLinks theme={theme} toggleTheme={toggleTheme} />
    </header>
  );
}

function SubpageHeader({ livePage, resumePage, theme, toggleTheme }) {
  const [menu, setMenu] = useState(false);
  const headerRef = useRef(null);
  const menuToggleRef = useRef(null);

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

  return (
    <header className="subpage-header" ref={headerRef}>
      <div className="container subpage-header-inner">
        <a href={withBase('/')} className="brand" aria-label={`${profile.shortName} home`}>
          <span className="brand-mark" aria-hidden="true">
            gr<span>.</span>
          </span>
          <span>{profile.name}</span>
        </a>
        <nav
          id="subpage-navigation"
          aria-label="Main navigation"
          className={menu ? 'subpage-nav is-open' : 'subpage-nav'}
        >
          <a href={withBase('/#about')} onClick={() => setMenu(false)}>
            About
          </a>
          <a href={withBase('/#projects')} onClick={() => setMenu(false)}>
            Projects
          </a>
          <a
            href={withBase('/links/')}
            aria-current={livePage ? 'page' : undefined}
            onClick={() => setMenu(false)}
          >
            Archive &amp; Live Apps
          </a>
          <a
            href={withBase('/resume/')}
            aria-current={resumePage ? 'page' : undefined}
            onClick={() => setMenu(false)}
          >
            Resume
          </a>
          <a href={withBase('/#contact')} className="nav-accent" onClick={() => setMenu(false)}>
            Contact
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
            aria-controls="subpage-navigation"
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
          >
            <Icon name={menu ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}

function TechPills({ items }) {
  return (
    <ul className="tech-pills" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function AboutSection() {
  return (
    <section id="about" className="split-section" aria-labelledby="about-heading">
      <div className="mobile-sticky-heading">
        <h2 id="about-heading">About</h2>
      </div>
      <div className="about-prose">
        <p>
          I’m <strong>{profile.name}</strong>, a computer science undergraduate at{' '}
          <strong>{profile.university}</strong> interested in software that pairs thoughtful UI
          design with solid backend architecture, clear security boundaries, and reproducible tests.
        </p>
        <p>
          My recent work spans full-stack placement workflows in{' '}
          <a className="prose-link" href={withBase('/projects/cpms/')}>
            Campus Placement Management System (CPMS)
          </a>
          , serving as primary developer (via AI-assisted engineering) on{' '}
          <a className="prose-link" href={withBase('/projects/smartgov/')}>
            SmartGovAI-2026
          </a>
          —an English-default trilingual Flask healthcare portal—building{' '}
          <a className="prose-link" href={withBase('/projects/algotrace/')}>
            AlgoTrace
          </a>{' '}
          to step through 36 algorithms in Pyodide WebAssembly, and implementing client/server file
          operations in{' '}
          <a className="prose-link" href={withBase('/projects/remotefs/')}>
            RemoteFS
          </a>{' '}
          using Java RMI.
        </p>
        <p>
          Outside shipping repositories, I focus on strengthening core foundations across Data
          Structures, Algorithms, Operating Systems, Databases, and Computer Networks on{' '}
          <External className="prose-link" href={profile.leetcode}>
            LeetCode
          </External>{' '}
          while preparing for GATE CSE.
        </p>
      </div>
    </section>
  );
}

function FocusSection() {
  return (
    <section id="focus" className="split-section" aria-labelledby="focus-heading">
      <div className="mobile-sticky-heading">
        <h2 id="focus-heading">Focus &amp; Foundations</h2>
      </div>
      <ol className="card-list">
        {focusItems.map((item) => (
          <li className="hover-card-item" key={item.title}>
            <div className="hover-card">
              <div className="card-overlay" aria-hidden="true" />
              <div className="card-meta">{item.period}</div>
              <div className="card-content">
                <h3>
                  <a className="card-primary-link" href={withBase(item.href)}>
                    <span className="card-hit-area" aria-hidden="true" />
                    <span>{item.title}</span>
                    <Icon name="external" className="arrow-tilt" />
                  </a>
                </h3>
                <p className="card-subtitle">{item.subtitle}</p>
                <p className="card-summary">{item.summary}</p>
                {item.links?.length > 0 && (
                  <ul className="card-sublinks">
                    {item.links.map((link) => (
                      <li key={link.label}>
                        {link.internal ? (
                          <a href={withBase(link.href)}>
                            <Icon name="file" />
                            {link.label}
                          </a>
                        ) : (
                          <External href={link.href}>
                            <Icon name="external" />
                            {link.label}
                          </External>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                <TechPills items={item.tags} />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="section-cta-wrap">
        <a className="section-cta-link" href={withBase('/resume/')}>
          <span>View Printable Academic Resume</span>
          <Icon name="external" className="arrow-tilt" />
        </a>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [filter, setFilter] = useState('All projects');
  const shown = projects.filter((p) => filter === 'All projects' || p.category === filter);

  return (
    <section id="projects" className="split-section" aria-labelledby="projects-heading">
      <div className="mobile-sticky-heading">
        <h2 id="projects-heading">Selected Projects</h2>
      </div>
      <div className="project-filter" role="group" aria-label="Filter projects">
        {['All projects', ...new Set(projects.map((p) => p.category))].map((item) => (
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
      <ul className="card-list">
        {shown.map((project) => (
          <li className="hover-card-item" key={project.slug}>
            <div className="hover-card project-row-card">
              <div className="card-overlay" aria-hidden="true" />
              <div className="project-thumb-wrap">
                <img
                  src={withBase(project.image)}
                  alt={project.imageAlt}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  loading={project.index === '01' ? 'eager' : 'lazy'}
                  decoding="async"
                  className="project-thumb"
                />
              </div>
              <div className="card-content">
                <h3>
                  <a className="card-primary-link" href={withBase(projectPath(project))}>
                    <span className="card-hit-area" aria-hidden="true" />
                    <span>{project.shortName}</span>
                    <Icon name="external" className="arrow-tilt" />
                  </a>
                </h3>
                <p className="card-summary">{project.summary}</p>
                <ul className="card-sublinks">
                  <li>
                    <a href={withBase(projectPath(project))}>
                      <Icon name="book" />
                      Case study ({project.index})
                    </a>
                  </li>
                  {project.demo && (
                    <li>
                      <External href={project.demo}>
                        <Icon name="external" />
                        Live demo
                      </External>
                    </li>
                  )}
                  <li>
                    <External href={project.source}>
                      <Icon name="github" />
                      Source
                    </External>
                  </li>
                </ul>
                <TechPills items={project.stack} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="section-cta-wrap">
        <a className="section-cta-link archive-arrow-link" href={withBase('/links/')}>
          <span>View Full Project Archive &amp; Live Apps</span>
          <Icon name="arrow" className="arrow-slide" />
        </a>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="split-section" aria-labelledby="skills-heading">
      <div className="mobile-sticky-heading">
        <h2 id="skills-heading">Skills &amp; Tools</h2>
      </div>
      <div className="skills-list">
        {skillGroups.map((group) => (
          <article className="skill-row-card" key={group.title}>
            <div className="skill-row-top">
              <div className="skill-row-title">
                <span className="skill-badge">
                  <Icon name={group.icon} />
                </span>
                <h3>{group.title}</h3>
              </div>
              <a className="skill-proof-link" href={withBase(group.href)}>
                {group.proof}
                <Icon name="external" />
              </a>
            </div>
            <TechPills items={group.items} />
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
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
    <section id="contact" className="split-section contact-split" aria-labelledby="contact-heading">
      <div className="mobile-sticky-heading">
        <h2 id="contact-heading">Contact</h2>
      </div>
      <div className="contact-box">
        <p className="contact-lead">
          Open to collaborating on software engineering problems, open-source tooling, or technical
          discussions. Reach me directly by email or explore my code on GitHub.
        </p>
        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            Send email
            <Icon name="mail" />
          </a>
          <button type="button" className="button button-secondary" onClick={copyEmail}>
            <Icon name={copyState === 'copied' ? 'check' : 'copy'} />
            {copyState === 'copied' ? 'Email copied' : 'Copy email'}
          </button>
          <a className="button button-ghost" href={withBase('/resume/')}>
            <Icon name="file" />
            Resume
          </a>
        </div>
        <p className="copy-status" role="status" aria-live="polite" aria-atomic="true">
          {copyState === 'manual'
            ? `Copy is unavailable here. Email: ${profile.email}`
            : copyState === 'copied'
              ? `Copied ${profile.email} to clipboard.`
              : ''}
        </p>
      </div>
    </section>
  );
}

function Footer({ compact = false }) {
  return (
    <footer className={compact ? 'colophon colophon-split' : 'colophon container'}>
      <p>
        Designed and engineered by <strong>{profile.name}</strong> with React &amp; static
        prerendering. Self-hosted Inter typography, strict Content Security Policy, and claims
        grounded directly in repository documentation.
      </p>
      <div className="colophon-meta">
        <span>
          <span suppressHydrationWarning>{new Date().getFullYear()}</span> ·{' '}
          <a href={withBase('/resume/')}>Academic Resume</a> ·{' '}
          <a href={withBase('/links/')}>Project Archive</a>
        </span>
        <a href="#main">
          Back to top
          <Icon name="down" />
        </a>
      </div>
    </footer>
  );
}

function HomePage({ theme, toggleTheme }) {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sections = JUMP_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="split-container">
      <SplitSidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main id="main" className="split-main" tabIndex={-1}>
        <AboutSection />
        <FocusSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
        <Footer compact />
      </main>
    </div>
  );
}

function ProjectPage({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main id="main" className="case-page" tabIndex={-1}>
      <div className="container">
        <a className="back-link" href={withBase('/#projects')}>
          <Icon name="arrow" />
          All projects
        </a>
        <div className="case-header">
          <p className="eyebrow">
            <span>{project.index}</span>
            {project.category.toUpperCase()} · CASE STUDY
          </p>
          <h1>{project.name}</h1>
          <p className="case-tagline">{project.tagline}</p>
          {project.role && (
            <p className="project-role">
              <strong>My role: {project.role}</strong>
              {project.developmentApproach && <span>{project.developmentApproach}</span>}
            </p>
          )}
          <TechPills items={project.stack} />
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
            src={withBase(project.image)}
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
            <a href="#scope">Scope &amp; limitations</a>
            <a href="#run">Explore the project</a>
          </aside>
          <div className="case-prose">
            {project.contribution && (
              <section id="my-role" aria-labelledby="my-role-heading">
                <p className="eyebrow">OWNERSHIP &amp; DEVELOPMENT APPROACH</p>
                <h2 id="my-role-heading">My role</h2>
                <p>{project.contribution}</p>
              </section>
            )}
            <section id="overview" aria-labelledby="overview-heading">
              <p className="eyebrow">THE PROBLEM &amp; IMPLEMENTATION</p>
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
              <TechPills items={project.concepts} />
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
              <h2 id="scope-heading">Scope &amp; limitations</h2>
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
        <a className="next-project" href={withBase(projectPath(next))}>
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
    <main id="main" className="archive-page container" tabIndex={-1}>
      <a className="back-link" href={withBase('/')}>
        <Icon name="arrow" />
        {profile.name}
      </a>
      <header className="archive-heading">
        <p className="eyebrow">
          <span>ARCHIVE</span>LIVE APPS &amp; REPOSITORIES
        </p>
        <h1>All Projects &amp; Live Apps</h1>
        <p>
          Complete index of hosted browser demos, full-stack systems, utilities, and academic tools
          with explicit hosting and persistence boundaries.
        </p>
      </header>

      <section className="archive-table-section" aria-labelledby="archive-table-heading">
        <h2 id="archive-table-heading" className="sr-only">
          Project Archive
        </h2>
        <div className="archive-table-wrap">
          <table className="archive-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Category</th>
                <th>Built with</th>
                <th>Links</th>
              </tr>
            </thead>
            <tbody>
              {liveApps.map((app) => (
                <tr key={app.name}>
                  <td className="archive-name">
                    <External href={app.url}>
                      {app.name}
                      <Icon name="external" />
                    </External>
                  </td>
                  <td className="archive-cat">{app.category}</td>
                  <td>
                    <TechPills items={app.stack} />
                  </td>
                  <td className="archive-links">
                    <External href={app.url}>App</External>
                    {app.source && <External href={app.source}>Source</External>}
                  </td>
                </tr>
              ))}
              <tr>
                <td className="archive-name">
                  <a href={withBase('/projects/remotefs/')}>
                    RemoteFS
                    <Icon name="arrow" />
                  </a>
                </td>
                <td className="archive-cat">Java RMI · local CLI</td>
                <td>
                  <TechPills items={['Java 11+', 'RMI', 'java.nio.file']} />
                </td>
                <td className="archive-links">
                  <a href={withBase('/projects/remotefs/')}>Case study</a>
                  <External href={`${profile.github}/remoteFS`}>Source</External>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="archive-cards-section" aria-labelledby="live-cards-heading">
        <h2 id="live-cards-heading" className="section-subhead">
          Interactive Hosted Editions
        </h2>
        <div className="live-grid">
          {liveApps.map((app, index) => (
            <article className="live-card" key={app.name}>
              <div className="live-card-top">
                <span className="micro-label">{app.category}</span>
                <span className="live-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3>{app.name}</h3>
              <p className="live-description">{app.description}</p>
              <TechPills items={app.stack} />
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
      </section>

      <aside className="local-project-note">
        <div>
          <p className="eyebrow">RUN LOCALLY</p>
          <h2>RemoteFS</h2>
          <p>
            A Java RMI file-system project for a local network. Read the case study for its
            architecture and compilation steps.
          </p>
        </div>
        <a href={withBase('/projects/remotefs/')} className="button button-secondary">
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

function ResumePage() {
  function printResume() {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  }
  return (
    <main id="main" className="resume-page container" tabIndex={-1}>
      <div className="resume-toolbar">
        <a className="back-link" href={withBase('/')}>
          <Icon name="arrow" />
          Back to the portfolio
        </a>
        <div className="resume-toolbar-actions">
          <a className="button button-secondary" href={withBase('/links/')}>
            Project archive <Icon name="arrow" />
          </a>
          <button type="button" className="button button-primary" onClick={printResume}>
            <Icon name="printer" /> Print / Save PDF
          </button>
        </div>
      </div>

      <article className="resume-sheet">
        <div className="resume-header">
          <div>
            <p className="eyebrow">
              <span>CV</span>ACADEMIC RESUME
            </p>
            <h1>{profile.name}</h1>
            <p className="resume-subtitle">
              {profile.education} · {profile.university}
            </p>
          </div>
          <ul className="resume-contact-list" aria-label="Profile links">
            <li>
              <a href={`mailto:${profile.email}`}>
                <Icon name="mail" />
                {profile.email}
              </a>
            </li>
            <li>
              <External href={profile.github}>
                <Icon name="github" />
                github.com/giridharreddy-dev
              </External>
            </li>
            <li>
              <External href={profile.linkedin}>
                <Icon name="linkedin" />
                LinkedIn Profile
              </External>
            </li>
            <li>
              <External href={profile.leetcode}>
                <Icon name="code" />
                leetcode.com/u/ObscuraX86
              </External>
            </li>
          </ul>
        </div>

        <section className="resume-section" aria-labelledby="resume-summary">
          <h2 id="resume-summary">Summary &amp; Core Focus</h2>
          <p>
            Computer Science &amp; Engineering undergraduate at {profile.university} building
            full-stack web applications, offline-resilient accessibility tools, interactive
            WebAssembly visualizers, and networked Java systems while strengthening core CS and GATE
            CSE foundations.
          </p>
        </section>

        <section className="resume-section" aria-labelledby="resume-education">
          <h2 id="resume-education">Education</h2>
          <div className="resume-row">
            <div>
              <h3>{profile.university}</h3>
              <p>{profile.education}</p>
            </div>
            <span className="resume-tag">Undergraduate (In Progress)</span>
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-projects">
          <h2 id="resume-projects">Selected Engineering Projects</h2>
          <div className="resume-projects">
            {projects.map((p) => (
              <div className="resume-project-item" key={p.slug}>
                <div className="resume-row">
                  <h3>
                    <a href={withBase(projectPath(p))}>{p.name}</a>
                  </h3>
                  <span className="resume-stack">{p.stack.join(' · ')}</span>
                </div>
                <p>{p.summary}</p>
                <div className="resume-item-links">
                  <a href={withBase(projectPath(p))}>Case study</a>
                  {p.demo && <External href={p.demo}>Live demo</External>}
                  <External href={p.source}>GitHub source</External>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-skills">
          <h2 id="resume-skills">Technical Skills</h2>
          <div className="resume-skills-grid">
            {skillGroups.map((group) => (
              <div className="resume-skill-block" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}

function NotFound() {
  return (
    <main id="main" className="not-found container" tabIndex={-1}>
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>This page took a different path.</h1>
      <p>The link may have moved. The projects are still here.</p>
      <a className="button button-primary" href={withBase('/')}>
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
  const resumePage = normalized === '/resume';
  const project = resolveProject(normalized);
  const { theme, toggleTheme } = useThemeControl();

  useEffect(() => {
    const root = document.documentElement;
    const onPointerMove = (e) => {
      root.style.setProperty('--mx', `${e.clientX}px`);
      root.style.setProperty('--my', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <div className="app-shell">
      <div className="spotlight" aria-hidden="true" />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {home ? (
        <HomePage theme={theme} toggleTheme={toggleTheme} />
      ) : (
        <>
          <SubpageHeader
            livePage={livePage}
            resumePage={resumePage}
            theme={theme}
            toggleTheme={toggleTheme}
          />
          {livePage ? (
            <LiveAppsPage />
          ) : resumePage ? (
            <ResumePage />
          ) : project ? (
            <ProjectPage project={project} />
          ) : (
            <NotFound />
          )}
          <Footer />
        </>
      )}
    </div>
  );
}
