import { useEffect, useMemo, useState } from 'react'

const profile = {
  name: 'Manu Kumar P',
  role: 'MCA Student · Technology Enthusiast',
  location: 'Bengaluru, India',
  email: 'its.manukumar13@gmail.com',
  github: 'https://github.com/manu-2006',
  linkedin: 'https://www.linkedin.com/in/manu-kumar-p-00a66235b/',
  instagram: 'https://www.instagram.com/im_._manu',
}

const projects = [
  {
    number: '01', name: 'Smart Campus', category: 'Mobile application',
    description: 'A connected campus platform bringing students, faculty and administrators together with academic tools, attendance workflows, announcements and campus services.',
    stack: ['Android', 'Java', 'Supabase', 'PostgreSQL', 'HTML · CSS · JS'],
    href: 'https://github.com/manu-2006/Smart-Campus-', featured: true, type: 'campus',
    note: 'Campus life, in one place',
  },
  {
    number: '02', name: 'Stride', category: 'Fitness · Android',
    description: 'A fitness and activity tracker with background step counting, GPS workouts, goals, streaks, activity insights and friend groups with leaderboards.',
    stack: ['Kotlin', 'Android SDK', 'Supabase', 'JavaScript'],
    href: 'https://github.com/manu-2006/Stride', featured: true, type: 'stride',
    note: 'Every step counts',
  },
  {
    number: '03', name: 'AI Digital Twin Hacker', category: 'Web security · Python',
    description: 'An educational web-security analysis tool that scans websites, checks exposed services, calculates risk and presents AI-assisted attack predictions and security recommendations.',
    stack: ['Python', 'Flask', 'JavaScript', 'Chart.js'],
    href: 'https://github.com/manu-2006/AI-Digital-Twin-Hacker', featured: true, type: 'security',
    note: 'Understand risk. Improve security.',
  },
  {
    number: '04', name: 'AgriVision', category: 'AI · Computer vision',
    description: 'An offline plant-disease detection application that analyzes leaf images with a trained deep-learning model and presents predictions with treatment suggestions.',
    stack: ['Python', 'TensorFlow', 'OpenCV', 'Flask'],
    href: 'https://github.com/manu-2006/Agrivision', featured: false, type: 'agri',
    note: 'Computer vision for agriculture',
  },
]

const skillGroups = [
  { title: 'Development', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Java', 'C / C++'] },
  { title: 'Tools & platforms', items: ['Git & GitHub', 'VS Code', 'Supabase', 'PostgreSQL', 'Vercel', 'Linux'] },
  { title: 'Areas I explore', items: ['Artificial Intelligence', 'Machine Learning', 'Computer Vision', 'Web Security', 'UI / UX'] },
]

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'arrow') return <svg {...common}><path d="M5 12h14M13 5l7 7-7 7" /></svg>
  if (name === 'external') return <svg {...common}><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" /></svg>
  if (name === 'github') return <svg {...common}><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.3 13.3 0 0 0-7 0C5.5 1.2 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 2.8 8.7c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 18.1V22" /></svg>
  if (name === 'sun') return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
  if (name === 'moon') return <svg {...common}><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" /></svg>
  if (name === 'mail') return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
  return null
}

function ProjectVisual({ type }) {
  return (
    <div className={'project-visual visual-' + type} aria-hidden="true">
      <div className="visual-top"><span /><span /><span /><i>preview / 0{projects.find(p => p.type === type)?.number}</i></div>
      {type === 'campus' && <div className="campus-ui"><div className="mini-side"><b>SC.</b><span /><span /><span /><span /></div><div className="mini-main"><small>GOOD MORNING</small><b>Your campus,<br />connected.</b><div className="mini-stats"><i>Attendance <strong>92%</strong></i><i>Assignments <strong>04</strong></i></div><div className="mini-lines"><span /><span /><span /></div></div></div>}
      {type === 'stride' && <div className="stride-ui"><div className="stride-ring"><div><b>8,426</b><small>STEPS TODAY</small></div></div><div className="stride-bottom"><span>DAILY GOAL</span><b>84%</b><i /></div></div>}
      {type === 'security' && <div className="security-ui"><div className="security-score"><small>OVERALL RISK</small><b>LOW</b><span>Security assessment</span></div><div className="security-bars"><i /><i /><i /><i /><i /></div><div className="security-terminal"><span>● scan completed</span><span>✓ headers analyzed</span><span>✓ report generated</span></div></div>}
      {type === 'agri' && <div className="agri-ui"><div className="leaf-shape">✳</div><div><small>IMAGE ANALYSIS</small><b>Plant health<br />detected</b><span>Prediction ready · 96.4%</span></div></div>}
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className={'project-card ' + (project.featured ? 'is-featured' : '')}>
      <ProjectVisual type={project.type} />
      <div className="project-content">
        <div className="project-meta"><span>{project.number} / 04</span><span>{project.category}</span></div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="tech-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
        <a className="project-link" href={project.href} target="_blank" rel="noreferrer">Explore repository <Icon name="arrow" size={16} /></a>
      </div>
    </article>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('manu-theme') === 'dark' } catch { return false }
  })
  const visibleProjects = useMemo(() => projects.filter(p => showAll || p.featured), [showAll])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try { localStorage.setItem('manu-theme', dark ? 'dark' : 'light') } catch {}
  }, [dark])

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); window.alert('Email address copied') }
    catch { window.location.href = 'mailto:' + profile.email }
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">m<span>.</span></span><span>MANU KUMAR P</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><span /><span /></button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
          {[['About', '#about'], ['Projects', '#projects'], ['Skills', '#skills'], ['Journey', '#journey'], ['Contact', '#contact']].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setDark(v => !v)} aria-label="Toggle color theme"><Icon name={dark ? 'sun' : 'moon'} size={17} /></button>
          <a className="header-cta" href="#contact">Let’s talk <Icon name="arrow" size={15} /></a>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy" data-reveal>
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR LEARNING & COLLABORATION</div>
            <p className="hero-intro">Hello, I’m</p>
            <h1>Manu Kumar<br /><span>P.</span></h1>
            <p className="hero-role">MCA Student <b>·</b> Technology Enthusiast</p>
            <p className="hero-description">I’m interested in how technology works — and even more interested in building useful things with it. I explore software, AI and the web through hands-on projects.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <Icon name="arrow" size={17} /></a>
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={17} /> GitHub profile</a>
            </div>
            <div className="hero-location"><span>BASED IN</span><b>{profile.location}</b></div>
          </div>
          <div className="hero-art" data-reveal>
            <div className="hero-image-frame"><img src="/img/photos/portrait-hero.jpg" alt="Portrait of Manu Kumar P" /></div>
            <div className="hero-index"><span>PORTFOLIO</span><b>2026 — 27</b></div>
            <div className="hero-stamp">CURIOUS<br />BY DESIGN<span>✳</span></div>
            <div className="hero-caption">Learning by building.<br />Growing with every project.</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about-section section-wrap section-pad" id="about">
          <div className="section-kicker" data-reveal><span>01</span> / A LITTLE ABOUT ME</div>
          <div className="about-grid">
            <h2 data-reveal>Curiosity<br />turns into<br /><em>creation.</em></h2>
            <div className="about-copy" data-reveal>
              <p className="about-lead">I’m a Bengaluru-based MCA student who enjoys exploring technology and turning what I learn into practical projects.</p>
              <p>I completed my BCA and am currently pursuing my Master of Computer Applications. Along the way, I’ve worked on projects across Android development, web applications, artificial intelligence and computer vision.</p>
              <p>I believe the best way to understand a technology is to build with it, test ideas, solve problems and keep improving.</p>
              <div className="about-facts"><div><b>MCA</b><span>Currently pursuing</span></div><div><b>Build</b><span>Learn by doing</span></div><div><b>BLR</b><span>Bengaluru, India</span></div></div>
            </div>
          </div>
        </section>

        <section className="projects-section section-wrap section-pad" id="projects">
          <div className="section-kicker" data-reveal><span>02</span> / SELECTED WORK</div>
          <div className="section-heading" data-reveal><div><h2>Projects with<br /><em>a purpose.</em></h2><p>A few things I’ve explored, designed and built.</p></div><span className="featured-label">FEATURED PROJECTS <b>03</b></span></div>
          <div className="projects-grid">{visibleProjects.map(project => <ProjectCard key={project.name} project={project} />)}</div>
          <div className="projects-more"><button className="button button-outline" onClick={() => setShowAll(v => !v)}>{showAll ? 'Show featured only' : 'View all projects'} <Icon name="arrow" size={16} /></button></div>
        </section>

        <section className="skills-section section-wrap section-pad" id="skills">
          <div className="section-kicker" data-reveal><span>03</span> / TOOLKIT</div>
          <div className="section-heading" data-reveal><div><h2>Tools I use.<br /><em>Ideas I explore.</em></h2><p>A growing toolkit — always learning something new.</p></div></div>
          <div className="skills-grid">{skillGroups.map((group, i) => <div className="skill-group" data-reveal key={group.title}><span className="skill-index">0{i + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
        </section>

        <section className="journey-section section-wrap section-pad" id="journey">
          <div className="section-kicker" data-reveal><span>04</span> / THE JOURNEY</div>
          <div className="section-heading" data-reveal><div><h2>Still learning.<br /><em>Always moving.</em></h2><p>My learning journey so far.</p></div></div>
          <div className="timeline">
            <div className="timeline-item" data-reveal><span className="timeline-year">2026 — PRESENT</span><div><h3>Master of Computer Applications</h3><p>Currently pursuing MCA and strengthening my foundations in computer applications, software and technology.</p></div><span className="timeline-status">CURRENT</span></div>
            <div className="timeline-item" data-reveal><span className="timeline-year">2023 — 2026</span><div><h3>Bachelor of Computer Applications</h3><p>Completed BCA and developed a foundation in programming, databases, web technologies and project development.</p></div><span className="timeline-status">COMPLETED</span></div>
            <div className="timeline-item" data-reveal><span className="timeline-year">ONGOING</span><div><h3>Independent Projects & Exploration</h3><p>Learning through building applications in Android, AI, computer vision and web development.</p></div><span className="timeline-status">IN PROGRESS</span></div>
          </div>
        </section>

        <section className="contact-section section-wrap section-pad" id="contact">
          <div className="contact-panel" data-reveal>
            <div className="section-kicker"><span>05</span> / GET IN TOUCH</div>
            <div className="contact-grid"><div><h2>Have an idea?<br /><em>Let’s connect.</em></h2><p>Open to conversations, project collaborations and opportunities to learn and grow.</p></div><div className="contact-details"><span>WRITE TO ME</span><a className="contact-email" href={'mailto:' + profile.email}>{profile.email}</a><button className="copy-button" onClick={copyEmail}>Copy email <span>↗</span></button><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <Icon name="external" size={14} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="external" size={14} /></a><a href={profile.instagram} target="_blank" rel="noreferrer">Instagram <Icon name="external" size={14} /></a></div></div></div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">m<span>.</span></span><span>MANU KUMAR P</span></a><span>Designed & built with curiosity.</span><a href="#home">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} Manu Kumar P</small></footer>
    </div>
  )
}
