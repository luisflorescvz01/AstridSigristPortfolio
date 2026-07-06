import { useEffect, useRef, useState, type ReactNode } from 'react'
import './App.css'

import astridPhoto from './assets/astrid.jpg'
import checateHero from './assets/checate-hero.jpg'
import checateG1 from './assets/checate-g1.jpg'
import checateG2 from './assets/checate-g2.jpg'
import checateG3 from './assets/checate-g3.jpg'
import checateG4 from './assets/checate-g4.jpg'
import titanesHero from './assets/titanes-hero.jpg'
import titanesCollage from './assets/titanes-collage.jpg'
import levainHero from './assets/levain-hero.jpg'
import levainCollage from './assets/levain-collage.jpg'
import traveluxHero from './assets/travelux-hero.jpg'
import traveluxS1 from './assets/travelux-s1.jpg'
import traveluxS2 from './assets/travelux-s2.jpg'
import complexHero from './assets/complex-hero.jpg'
import insightHero from './assets/insight-hero.jpg'
import insightG1 from './assets/insight-g1.jpg'
import insightG2 from './assets/insight-g2.jpg'
import insightG3 from './assets/insight-g3.jpg'
import vireoHero from './assets/vireo-hero.jpg'
import vireoMobile from './assets/vireo-mobile.jpg'
import socialCharles from './assets/social-charles.jpg'
import socialUxen from './assets/social-uxen.jpg'
import socialChecate from './assets/social-checate.jpg'

/* Vertical progress line replacing the native scrollbar */
function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      if (barRef.current) barRef.current.style.transform = `scaleY(${progress})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" ref={barRef} />
    </div>
  )
}

/* Fade-up reveal on scroll */
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  )
}

function Asterisk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="currentColor">
        <rect x="43" y="0" width="14" height="100" />
        <rect x="0" y="43" width="100" height="14" />
        <rect x="43" y="0" width="14" height="100" transform="rotate(45 50 50)" />
        <rect x="43" y="0" width="14" height="100" transform="rotate(-45 50 50)" />
      </g>
    </svg>
  )
}

const MENU = [
  { label: 'About', href: '#about' },
  {
    label: 'Work',
    href: '#work',
    children: [
      { label: 'Branding', href: '#branding' },
      { label: 'Editorial', href: '#editorial' },
      { label: 'UX/UI Design', href: '#uxui' },
      { label: 'Social media', href: '#social' },
    ],
  },
  { label: 'Contact', href: '#contact' },
]

function Nav({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <>
      <button
        type="button"
        className={`menu-btn ${open ? 'open' : ''}`}
        onClick={onToggle}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="sidebar"
      >
        <span />
        <span />
        <span />
      </button>
      <header className="nav">
        <div className="nav-left">
          <a href="#top" className="nav-brand">
            Portfolio
          </a>
        </div>
        <span className="nav-year">2026</span>
      </header>
    </>
  )
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <>
      <div className={`scrim ${open ? 'open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside id="sidebar" className={`sidebar ${open ? 'open' : ''}`} aria-hidden={!open}>
        <p className="sidebar-label">Menu</p>
        <nav className="sidebar-nav">
          {MENU.map((item) => (
            <div className="sidebar-group" key={item.label}>
              <a href={item.href} className="sidebar-link" onClick={onClose} tabIndex={open ? 0 : -1}>
                {item.label}
              </a>
              {item.children && (
                <div className="sidebar-sub">
                  {item.children.map((child) => (
                    <a
                      href={child.href}
                      className="sidebar-sublink"
                      onClick={onClose}
                      key={child.label}
                      tabIndex={open ? 0 : -1}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="sidebar-foot">
          <p className="sidebar-name">Astrid Sigrist</p>
          <p className="sidebar-role">Graphic Designer</p>
        </div>
      </aside>
    </>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <Reveal>
        <p className="hero-tagline">
          Visuals with <em>purpose.</em>
        </p>
        <h1 className="hero-name">Astrid Sigrist</h1>
        <p className="hero-role">Graphic Designer</p>
      </Reveal>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <Reveal>
        <p className="label">About me</p>
        <div className="about-grid">
          <div className="about-text">
            <h2 className="about-hi">Hi!</h2>
            <p>
              I&rsquo;m Astrid Sigrist, a Mexico-based 23 year old graphic designer and 2025
              graduate from the IEST Anáhuac University. With a strong passion for visual
              storytelling, my background in art led me to design as a way to transform visual
              problems into thoughtful, creative solutions.
            </p>
            <p>
              I have the most experience in branding, UX/UI, and editorial design, creating work
              that blends colorful, organic visuals with clean, intentional aesthetics. I believe
              design goes beyond looks&mdash;it&rsquo;s about communicating ideas clearly and
              creating meaningful visual experiences.
            </p>
            <p className="about-motto">
              Creating designs that <em>connect.</em>
            </p>
          </div>
          <div className="about-visual">
            <Asterisk className="about-asterisk" />
            <img src={astridPhoto} alt="Astrid Sigrist" className="about-photo" />
          </div>
        </div>
        <div className="about-facts">
          <div>
            <h3 className="fact-title">Education</h3>
            <p>
              <strong>August 2021 &ndash; Dec 2025:</strong> Bachelor&rsquo;s degree in graphic
              design at IEST Anáhuac
            </p>
            <p>
              <strong>Jan &ndash; June 2025:</strong> National mobility semester at Anáhuac Puebla.
            </p>
          </div>
          <div>
            <h3 className="fact-title">Languages</h3>
            <ul className="dot-list">
              <li>Native Spanish</li>
              <li>English B2</li>
              <li>Basic French</li>
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

const TIMELINE = [
  {
    period: '2025 — Puebla, Pue.',
    place: 'UXEN Neuromarketing',
    items: [
      'Design Intern. Creation of social media content (posts, copywriting, and social media calendar management).',
      'Design for an influencer ranking magazine project.',
      'Creation and design of brand books.',
    ],
  },
  {
    period: '2024 — Tampico, Tamps.',
    place: 'Quinde',
    items: ['Graphic Design Assistant for social stationery and social media.'],
  },
  {
    period: '2023 — Tampico, Tamps.',
    place: 'Creatio Dispatch',
    items: ['Graphic Design Assistant for the university’s graphic design office.'],
  },
  {
    period: '2022 — Tampico, Tamps.',
    place: 'Mariposa MX Marketing Agency',
    items: ['Product Photography and social media content creation.'],
  },
  {
    period: '2019–2025 — Tampico, Tamps.',
    place: 'iCrea Desarrollarte',
    items: ['Support and arts teacher for children.'],
  },
]

function Experience() {
  return (
    <section className="section experience" id="experience">
      <Reveal>
        <p className="label">Work experience</p>
        <div className="exp-grid">
          <div>
            <h2 className="serif-heading">Work Timeline</h2>
            <div className="timeline">
              {TIMELINE.map((job) => (
                <div className="timeline-item" key={job.period + job.place}>
                  <h3 className="timeline-period">{job.period}</h3>
                  <p className="timeline-place">{job.place}</p>
                  <ul className="dot-list">
                    {job.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="exp-side">
            <div>
              <h2 className="serif-heading">Softwares</h2>
              <ul className="dot-list software-list">
                <li>Adobe Illustrator</li>
                <li>Photoshop</li>
                <li>InDesign</li>
                <li>After Effects</li>
                <li>Figma</li>
                <li>Canva</li>
              </ul>
            </div>
            <div>
              <h2 className="serif-heading">Workshops</h2>
              <div className="workshop">
                <p className="workshop-date">November 2022</p>
                <p>
                  Staff at XXXII National Meeting of Graphic Design Schools &ldquo;Revirar&rdquo;.
                </p>
              </div>
              <div className="workshop">
                <p className="workshop-date">October 2023</p>
                <p>
                  Sponsorship Committee at the Fourth Photography Convention &ldquo;TROPICAL
                  22º97&rdquo;.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function Divider({ title, subtitle, id }: { title: string; subtitle?: string; id?: string }) {
  return (
    <section className="divider" id={id}>
      <span className="divider-corner left">Portfolio</span>
      <span className="divider-corner right">2026</span>
      <Reveal>
        <h2 className="divider-title">{title}</h2>
        {subtitle && <p className="divider-subtitle">{subtitle}</p>}
      </Reveal>
    </section>
  )
}

interface ProjectProps {
  title: string
  description: string
  hero: string
  heroAlt: string
  children?: ReactNode
}

function Project({ title, description, hero, heroAlt, children }: ProjectProps) {
  return (
    <article className="project">
      <Reveal>
        <div className="project-intro">
          <div className="project-info">
            <h3 className="project-title">{title}</h3>
            <p className="project-desc">{description}</p>
          </div>
          <img src={hero} alt={heroAlt} className="project-hero" loading="lazy" />
        </div>
      </Reveal>
      {children}
    </article>
  )
}

function Work() {
  return (
    <div id="work">
      <Divider title="Branding." id="branding" />

      <section className="section">
        <Project
          title="Chécate Girl"
          description="Brand identity for Chécate Girl, a social campaign empowering teenage girls in Mexico to overcome taboos and fears related to gynecological health."
          hero={checateHero}
          heroAlt="Chécate Girl brand identity"
        >
          <Reveal>
            <div className="gallery checate-gallery">
              <img src={checateG1} alt="Chécate Girl sticker set" loading="lazy" />
              <div className="gallery-col">
                <img src={checateG2} alt="Chécate Girl brochure" loading="lazy" />
                <img src={checateG3} alt="Chécate Girl flyers" loading="lazy" />
                <img src={checateG4} alt="Chécate Girl social media posts" loading="lazy" />
              </div>
            </div>
          </Reveal>
        </Project>

        <Project
          title="Titanes Tampico"
          description="Brand identity development for a basketball team representing Tampico, Mexico."
          hero={titanesHero}
          heroAlt="Titanes Tampico brand identity"
        >
          <Reveal>
            <img
              src={titanesCollage}
              alt="Titanes Tampico brand applications"
              className="gallery-full"
              loading="lazy"
            />
          </Reveal>
        </Project>

        <Project
          title="Levain Bakery"
          description="Brand redesign for a local bakery in Tampico, focused on refreshing its visual identity and creating a modern look."
          hero={levainHero}
          heroAlt="Levain Bakery brand redesign"
        >
          <Reveal>
            <img
              src={levainCollage}
              alt="Levain Bakery brand applications"
              className="gallery-full"
              loading="lazy"
            />
          </Reveal>
        </Project>
      </section>

      <Divider title="Editorial." id="editorial" />

      <section className="section">
        <Project
          title="Travelux"
          description="Creation of Travelux, an editorial magazine offering travel recommendations for tourists exploring Mexico."
          hero={traveluxHero}
          heroAlt="Travelux magazine"
        >
          <Reveal>
            <div className="gallery two-up">
              <img src={traveluxS1} alt="Travelux spread — Chapultepec" loading="lazy" />
              <img src={traveluxS2} alt="Travelux spread — Colmillo Masaryk" loading="lazy" />
            </div>
          </Reveal>
        </Project>

        <Project
          title="Complex Magazine"
          description="Redesign of Complex, an editorial magazine exploring contemporary pop culture, music, and fashion."
          hero={complexHero}
          heroAlt="Complex Magazine redesign"
        />

        <Project
          title="Insight 116"
          description="Creation of Insight 116, a magazine for graphic designers focused on the latest trends, influential designers, design events and industry insights."
          hero={insightHero}
          heroAlt="Insight 116 magazine"
        >
          <Reveal>
            <div className="gallery insight-gallery">
              <div className="gallery-col">
                <img src={insightG1} alt="Insight 116 trends spread" loading="lazy" />
                <img src={insightG2} alt="Insight 116 interior spreads" loading="lazy" />
              </div>
              <img src={insightG3} alt="Insight 116 designers spread" loading="lazy" />
            </div>
          </Reveal>
        </Project>
      </section>

      <Divider title="UX/UI Design." id="uxui" />

      <section className="section">
        <Project
          title="Vireo"
          description="Website design and development for Vireo, a clothing brand, that highlights the commitment to sustainable fashion."
          hero={vireoHero}
          heroAlt="Vireo website on a laptop"
        >
          <Reveal>
            <img
              src={vireoMobile}
              alt="Vireo mobile screens"
              className="gallery-full"
              loading="lazy"
            />
          </Reveal>
        </Project>
      </section>

      <Divider
        title="Social media."
        subtitle="Visual content created for social media networks such as Instagram and Facebook."
        id="social"
      />

      <section className="section">
        <div className="social-stack">
          <Reveal>
            <p className="social-caption">Charles STF</p>
            <img src={socialCharles} alt="Charles STF social media content" loading="lazy" />
          </Reveal>
          <Reveal>
            <p className="social-caption">UXEN Neuromarketing</p>
            <img src={socialUxen} alt="UXEN social media content" loading="lazy" />
          </Reveal>
          <Reveal>
            <p className="social-caption">Chécate Girl</p>
            <img src={socialChecate} alt="Chécate Girl social media content" loading="lazy" />
          </Reveal>
        </div>
      </section>
    </div>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <span className="divider-corner left">Portfolio</span>
      <span className="divider-corner right">2026</span>
      <Reveal>
        <div className="contact-grid">
          <h2 className="contact-title">
            Let&rsquo;s work
            <br />
            together!
          </h2>
          <div className="contact-links">
            <a href="mailto:astridsigristf22@gmail.com" className="contact-link">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.4V17h16V7.4l-8 5.4-8-5.4ZM4.9 7l7.1 4.8L19.1 7H4.9Z"
                  fill="currentColor"
                />
              </svg>
              astridsigristf22@gmail.com
            </a>
            <a
              href="https://wa.me/528332520589"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.2 14.8l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4Zm-3.1 4.2c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.4-.3-1.7-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.1-.2 0-.4.1-.5l.5-.6c.2-.2.2-.3.3-.5v-.5L10 8.7c-.2-.4-.4-.4-.6-.4h-.5Z"
                  fill="currentColor"
                />
              </svg>
              +52 833 252 0589
            </a>
          </div>
        </div>
        <div className="contact-sign">
          <p className="contact-name">Astrid Sigrist</p>
          <p className="contact-role">Graphic Designer</p>
        </div>
      </Reveal>
    </section>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <ScrollProgress />
      <Nav open={menuOpen} onToggle={() => setMenuOpen((v) => !v)} />
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Work />
        <Contact />
      </main>
      <footer className="footer">
        <p>© 2026 Astrid Sigrist — Portfolio</p>
      </footer>
    </>
  )
}

export default App
