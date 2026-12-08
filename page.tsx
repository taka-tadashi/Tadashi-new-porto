'use client';

import { useEffect, type CSSProperties } from 'react';

const projects = [
  {
    number: '01',
    title: 'Multi-Agent Intelligence',
    description: 'Exploring how groups of AI agents can collaborate, share context, and solve complex tasks.',
    tags: ['Multi-agent', 'Research'],
    color: 'red',
    art: 'agents',
  },
  {
    number: '02',
    title: 'Biological Intelligence',
    description: 'An ongoing exploration of biological memory, neural systems, and ideas for more adaptive AI.',
    tags: ['Bio-inspired AI', 'Memory'],
    color: 'yellow',
    art: 'brain',
  },
  {
    number: '03',
    title: 'Cloud Operations',
    description: 'Practical work around cloud platforms, monitoring, automation, and reliable operations.',
    tags: ['Cloud', 'Automation'],
    color: 'blue',
    art: 'cloud',
  },
];

const skills = [
  { title: 'AI & ML', color: 'red', items: ['Python', 'PyTorch', 'Multi-agent systems', 'Research'] },
  { title: 'Software', color: 'blue', items: ['TypeScript', 'JavaScript', 'Automation', 'System design'] },
  { title: 'Cloud', color: 'green', items: ['Azure', 'Docker', 'Linux', 'Cloud operations'] },
];

function Studs({ count = 3 }: { count?: number }) {
  return <span className="stud-row" aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} />)}</span>;
}

function Minifigure({ pose = 'working' }: { pose?: 'working' | 'wave' | 'build' | 'point' | 'finish' }) {
  return (
    <div className={`minifigure pose-${pose}`} aria-label="Tadashi as a brick minifigure wearing glasses">
      <div className="hair" />
      <div className="head">
        <span className="eyes" />
        <span className="glasses"><i /><i /><b /></span>
        <span className="smile" />
      </div>
      <div className="arm arm-left" />
      <div className="arm arm-right" />
      <div className="torso"><span>T</span></div>
      <div className="leg leg-left" />
      <div className="leg leg-right" />
    </div>
  );
}

function ProjectArtwork({ art }: { art: string }) {
  return (
    <div className={`project-art art-${art}`} aria-hidden="true">
      {art === 'agents' && <div className="agent-orbit"><i /><i /><i /></div>}
      {art === 'brain' && <div className="brain-art"><i /><i /><i /><i /><i /><b /><b /><b /></div>}
      {art === 'cloud' && <div className="cloud-art"><span /><i /><i /><i /></div>}
      <div className="art-bricks"><i /><i /><i /></div>
      <span className="art-spark">✦</span>
    </div>
  );
}

function HeroScene() {
  return (
    <div className="hero-scene" aria-label="A bright brick-built AI studio">
      <span className="scene-note">TADASHI'S LITTLE WORLD <b>01</b></span>
      <span className="scene-sun" />
      <div className="float-badge badge-ai"><span>✳</span>AI systems</div>
      <div className="float-badge badge-cloud"><span>▦</span>Cloud engineering</div>
      <div className="float-badge badge-bio"><span>⌘</span>Bio-inspired research</div>
      <div className="window-frame"><i /><i /><i /><i /><i /><i /></div>
      <div className="desk-bricks"><i /><i /><i /><i /><i /></div>
      <div className="laptop"><span>AI</span><i /></div>
      <div className="brick-tower"><i /><i /><i /><i /></div>
      <div className="hero-figure"><Minifigure /></div>
      <span className="flying-brick"><i /><i /></span>
      <div className="scene-floor"><Studs count={7} /></div>
    </div>
  );
}

function ResearchArtwork() {
  return (
    <div className="research-art" aria-hidden="true">
      <div className="network-brain"><i /><i /><i /><i /><i /><i /><i /><i /><b /><b /><b /><b /></div>
      <div className="research-agent agent-left"><span>AI</span></div>
      <div className="research-agent agent-right"><span>AI</span></div>
      <div className="research-base"><i /><i /><i /></div>
      <Minifigure pose="point" />
    </div>
  );
}

function ContactArt() {
  return (
    <div className="contact-art" aria-hidden="true">
      <div className="contact-tower"><i /><i /><i /><i /></div>
      <Minifigure pose="finish" />
      <span className="contact-spark">✦</span>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="site-header wrap">
        <a className="brand" href="#top" aria-label="Tadashi home"><span className="brand-mark"><i /><i /><i /></span><span>TADASHI</span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a><a href="#projects">Projects</a><a href="#research">Research</a><a href="#skills">Skills</a>
        </nav>
        <a className="nav-cta" href="mailto:YOUR_EMAIL@example.com">LET’S TALK <span>↗</span></a>
      </header>

      <main id="top" className="wrap">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" />AI ENGINEER <b>·</b> INDEPENDENT RESEARCHER</div>
            <h1>Building<br /><span>intelligence</span><br />brick by brick.</h1>
            <p>I build AI systems, work across cloud engineering, and explore what biological intelligence can teach us about more adaptive AI.</p>
            <div className="hero-actions">
              <a className="button-primary" href="#projects">Explore my builds <b>↘</b></a>
              <a className="text-link" href="#about">A little about me <span>→</span></a>
            </div>
            <div className="mini-note"><Studs />Curious by nature. Builder by habit.</div>
          </div>
          <HeroScene />
        </section>

        <section id="about" className="about-section reveal-section" data-reveal>
          <div className="about-art">
            <span className="about-spark">✦</span>
            <div className="about-figure"><Minifigure pose="wave" /></div>
            <div className="about-brick"><i /><i /><i /></div>
            <strong>Curiosity is the first brick.</strong>
          </div>
          <div className="about-copy">
            <div className="kicker">A bit about the builder</div>
            <h2>Hi, I’m Tadashi.</h2>
            <p>I’m an AI engineer with a background in software and cloud engineering. I’m especially curious about multi-agent systems and how biological intelligence—particularly memory—can inspire new approaches to AI.</p>
            <div className="about-stamp"><Studs count={2} /><span>AI · RESEARCH · CLOUD</span></div>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="section-head reveal-section" data-reveal>
            <div><div className="kicker">Made of many little ideas</div><h2>Selected builds<span className="heading-period">.</span></h2></div>
            <p>Questions, experiments, and useful things—assembled one piece at a time.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card reveal-section card-${project.color}`} data-reveal key={project.title} style={{ '--delay': `${index * 120}ms` } as CSSProperties}>
                <div className="project-card-top"><span>BUILD {project.number}</span><Studs count={2} /></div>
                <ProjectArtwork art={project.art} />
                <div className="project-info"><h3>{project.title}</h3><p>{project.description}</p>
                  <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="research-section reveal-section" data-reveal>
          <div className="research-heading"><div className="kicker">Still curious</div><h2>Research &amp; experiments<span className="heading-period">.</span></h2></div>
          <div className="research-card">
            <ResearchArtwork />
            <div className="research-copy">
              <span className="ongoing-tag"><i />ONGOING EXPLORATION</span>
              <h3>Multi-Agent Collective Intelligence<br />&amp; Biological Memory</h3>
              <p>Exploring how multiple agents can develop collective intelligence, and how ideas from biological memory might inform more adaptive artificial systems.</p>
              <a href="#contact" className="small-link">More about my research <span>↗</span></a>
            </div>
          </div>
        </section>

        <section id="skills" className="skills-section">
          <div className="section-head reveal-section" data-reveal>
            <div><div className="kicker">Pieces in my toolkit</div><h2>Things I work with<span className="heading-period">.</span></h2></div>
            <p>A growing toolkit for turning questions into working systems.</p>
          </div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <article className={`skill-card skill-${group.color} reveal-section`} data-reveal key={group.title} style={{ '--delay': `${index * 100}ms` } as CSSProperties}>
                <div className="skill-title"><span className="skill-icon">✦</span><h3>{group.title}</h3></div>
                <div className="skill-bricks">{group.items.map((item) => <span className="skill-brick" key={item}>{item}<i /></span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section reveal-section" data-reveal>
          <div className="contact-copy"><span className="kicker">Your turn to build</span><h2>Have an idea<br />to build?</h2><p>I’d love to hear what you’re working on.</p><a href="mailto:YOUR_EMAIL@example.com" className="button-dark">Email me <span>↗</span></a></div>
          <ContactArt />
        </section>
      </main>

      <footer className="site-footer wrap"><span className="footer-brand">TADASHI</span><span>Built with curiosity, one brick at a time.</span><a href="mailto:YOUR_EMAIL@example.com">Email me ↗</a></footer>
    </>
  );
}
