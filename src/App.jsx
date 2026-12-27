import { useEffect, useState } from 'react'

const profile = {
  email: 'its.manukumar13@gmail.com',
  github: 'https://github.com/manu-2006',
  linkedin: 'https://www.linkedin.com/in/manu-kumar-p-00a66235b/',
  instagram: 'https://www.instagram.com/im_._manu',
}

const projects = [
  {
    no: '01', name: 'Smart Campus', type: 'Android application',
    summary: 'A connected campus platform for students, faculty and administrators — bringing everyday academic workflows into one place.',
    details: 'Student and faculty portals, attendance workflows, assignments, announcements, campus requests and role-based administration.',
    stack: ['Android', 'Java', 'Supabase', 'PostgreSQL', 'HTML / CSS / JavaScript'],
    url: 'https://github.com/manu-2006/Smart-Campus-', visual: 'campus',
  },
  {
    no: '02', name: 'Stride', type: 'Fitness & activity tracking',
    summary: 'A fitness companion built around consistency, combining step tracking, GPS workouts and social activity.',
    details: 'Background step tracking, daily goals, streaks, workout history, activity insights, friends and group leaderboards.',
    stack: ['Kotlin', 'Android SDK', 'JavaScript', 'Supabase'],
    url: 'https://github.com/manu-2006/Stride', visual: 'stride',
  },
  {
    no: '03', name: 'AI Digital Twin Hacker', type: 'Web security research',
    summary: 'An educational security analysis tool that turns website scans into understandable risk insights and reports.',
    details: 'Website scanning, exposed-port checks, admin-panel discovery, risk scoring, AI-assisted attack predictions and downloadable reports.',
    stack: ['Python', 'Flask', 'JavaScript', 'Chart.js'],
    url: 'https://github.com/manu-2006/AI-Digital-Twin-Hacker', visual: 'security',
  },
  {
    no: '04', name: 'AgriVision', type: 'Computer vision',
    summary: 'An offline plant disease identification project using a trained image classification model.',
    details: 'Leaf image analysis and disease prediction with a locally available deep-learning model.',
    stack: ['Python', 'TensorFlow', 'Computer Vision'],
    url: 'https://github.com/manu-2006/Agrivision', visual: 'agri',
  },
]

const skillGroups = [
  { name: 'Programming', items: 'Python · Java · JavaScript · C / C++' },
  { name: 'Web & application', items: 'HTML · CSS · React · Android' },
  { name: 'Data & tools', items: 'Supabase · PostgreSQL · Git · GitHub · Linux' },
  { name: 'Areas of interest', items: 'Artificial Intelligence · Computer Vision · Web Security · UI / UX' },
]

function Arrow({ diagonal = false }) {
  return <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d={diagonal ? 'M4 12 12 4M5 4h7v7' : 'M2.5 8h10m-4-4 4 4-4 4'} stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function ProjectArtwork({ project }) {
  if (project.visual === 'security') {
    return <div className="project-art security-art"><img src="https://raw.githubusercontent.com/manu-2006/AI-Digital-Twin-Hacker/main/static/images/dashboard.png" alt="AI Digital Twin Hacker dashboard screenshot" loading="lazy" /><span className="art-caption">PRODUCT INTERFACE / DASHBOARD</span></div>
  }
  if (project.visual === 'stride') {
    return <div className="project-art stride-art"><div className="stride-wordmark">stride<span>.</span></div><img src="https://raw.githubusercontent.com/manu-2006/Stride/main/app/src/main/assets/www/icons/icon-512.png" alt="Stride application icon" loading="lazy" /><span className="art-caption">ANDROID / FITNESS TRACKING</span></div>
  }
  if (project.visual === 'campus') {
    return <div className="project-art campus-art"><div className="campus-monogram">SC<span>.</span></div><div className="campus-art-foot"><span>STUDENT</span><span>FACULTY</span><span>ADMINISTRATION</span></div><span className="art-caption">ANDROID / CAMPUS MANAGEMENT</span></div>
  }
  return <div className="project-art agri-art"><div className="agri-mark">A<span>g</span></div><div className="agri-art-foot">COMPUTER VISION / AGRICULTURE</div></div>
}

function ProjectCard({ project, compact = false }) {
  return <article className={'project-card ' + (compact ? 'project-card-compact' : '')}>
    <a className="project-art-link" href={project.url} target="_blank" rel="noreferrer" aria-label={'Open ' + project.name + ' repository'}>
      <ProjectArtwork project={project} />
      <span className="project-open"><Arrow diagonal /></span>
    </a>
    <div className="project-info">
      <div className="project-overline"><span>{project.no}</span><span>{project.type}</span></div>
      <h3><a href={project.url} target="_blank" rel="noreferrer">{project.name}</a></h3>
      <p>{project.summary}</p>
      <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
      <a className="project-read" href={project.url} target="_blank" rel="noreferrer">View repository <Arrow /></a>
    </div>
  </article>
}

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>
}

export default function App() {
  const [showAll, setShowAll] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const shownProjects = showAll ? projects : projects.slice(0, 3)

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('visible'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:' + profile.email
    }
  }

  const closeMenu = () => setMenuOpen(false)

  return <div className="portfolio">
    <header className="header">
      <a href="#top" className="wordmark" aria-label="Manu Kumar P home">MK<span>.</span></a>
      <button className="mobile-menu" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><span /><span /></button>
      <nav className={menuOpen ? 'navigation navigation-open' : 'navigation'} aria-label="Main navigation">
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#work" onClick={closeMenu}>Selected work</a>
        <a href="#skills" onClick={closeMenu}>Expertise</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
      <a className="header-contact" href="mailto:its.manukumar13@gmail.com">Get in touch <Arrow diagonal /></a>
    </header>

    <main id="top">
      <section className="intro layout">
        <div className="intro-copy" data-reveal>
          <p className="eyebrow"><span className="eyebrow-line" /> PORTFOLIO / 2026—27</p>
          <h1>Manu<br /><span>Kumar P.</span></h1>
          <div className="intro-bottom">
            <p className="intro-role">MCA student &amp;<br />technology enthusiast.</p>
            <div className="intro-description">
              <p>I enjoy understanding how things work and building useful digital experiences along the way.</p>
              <a href="#work" className="underlined-link">Explore selected work <Arrow /></a>
            </div>
          </div>
        </div>
        <div className="intro-photo" data-reveal>
          <img src="/img/photos/portrait-hero.jpg" alt="Manu Kumar P" fetchPriority="high" />
          <div className="photo-note"><span>BASED IN</span><b>Bengaluru, India</b></div>
        </div>
        <div className="intro-index">INDEPENDENTLY BUILT<br />WITH CURIOSITY &amp; CARE</div>
      </section>

      <section className="about layout section-space" id="about">
        <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
        <div className="about-layout">
          <h2 data-reveal>Learning by<br />making things<br /><i>that matter.</i></h2>
          <div className="about-text" data-reveal>
            <p className="about-lead">I’m a Bengaluru-based MCA student interested in software development and the possibilities of technology.</p>
            <p>After completing my BCA, I continued into postgraduate study to deepen my understanding of computer applications. I learn best by building — taking an idea, working through the details and turning it into something people can use.</p>
            <p>My projects span Android applications, web development, artificial intelligence and computer vision. I’m always looking to improve my fundamentals and approach each build with care.</p>
            <div className="about-meta"><span>EDUCATION</span><b>Master of Computer Applications</b><span>LOCATION</span><b>Bengaluru, India</b></div>
          </div>
        </div>
      </section>

      <section className="work layout section-space" id="work">
        <SectionLabel number="02">SELECTED WORK</SectionLabel>
        <div className="work-heading" data-reveal><h2>A few things<br /><i>I’ve built.</i></h2><p>Selected projects, experiments and<br />problems I’ve enjoyed working on.</p></div>
        <div className="projects-grid">{shownProjects.map(project => <ProjectCard key={project.no} project={project} compact={project.no === '04'} />)}</div>
        <div className="work-footer"><span>SHOWING {shownProjects.length.toString().padStart(2, '0')} OF {projects.length.toString().padStart(2, '0')} PROJECTS</span><button onClick={() => setShowAll(v => !v)}>{showAll ? 'Show selected work' : 'View all projects'} <Arrow /></button></div>
      </section>

      <section className="expertise layout section-space" id="skills">
        <SectionLabel number="03">EXPERTISE &amp; INTERESTS</SectionLabel>
        <div className="expertise-layout"><h2 data-reveal>My current<br /><i>toolkit.</i></h2><div className="expertise-list">{skillGroups.map((group, index) => <div className="expertise-row" data-reveal key={group.name}><span>0{index + 1}</span><div><h3>{group.name}</h3><p>{group.items}</p></div></div>)}</div></div>
      </section>

      <section className="education layout section-space">
        <SectionLabel number="04">EDUCATION</SectionLabel>
        <div className="education-row" data-reveal><span>2026 — PRESENT</span><div><h3>Master of Computer Applications</h3><p>Postgraduate study in computer applications.</p></div><b>IN PROGRESS</b></div>
        <div className="education-row" data-reveal><span>2023 — 2026</span><div><h3>Bachelor of Computer Applications</h3><p>Undergraduate foundation in computing and software development.</p></div><b>COMPLETED</b></div>
      </section>

      <section className="contact layout section-space" id="contact">
        <SectionLabel number="05">CONTACT</SectionLabel>
        <div className="contact-layout" data-reveal><div><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s start a<br /><i>conversation.</i></h2></div><div className="contact-right"><p>I’m open to connecting with people, exploring ideas and collaborating on thoughtful projects.</p><a className="contact-email" href={'mailto:' + profile.email}>{profile.email} <Arrow diagonal /></a><button className="copy-email" onClick={copyEmail}>{copied ? 'Copied to clipboard' : 'Copy email address'}</button><div className="socials"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a><a href={profile.instagram} target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a></div></div></div>
      </section>
    </main>

    <footer className="footer layout"><a href="#top" className="wordmark">MK<span>.</span></a><span>© {new Date().getFullYear()} Manu Kumar P</span><span>Designed with intention. Built with curiosity.</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>
}
