import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ─── Data ─────────────────────────────────────── */
const services = [
  {
    icon: '🏛️',
    title: 'Residential Design',
    desc: 'Bespoke living environments crafted around your lifestyle — from intimate apartments to palatial villas.',
  },
  {
    icon: '🏢',
    title: 'Commercial Spaces',
    desc: 'High-impact offices, retail flagships and hospitality venues that perform as powerfully as they look.',
  },
  {
    icon: '🎨',
    title: 'Concept & Styling',
    desc: 'Mood-boarding, material curation and FF&E selection that give every project a singular identity.',
  },
  {
    icon: '📐',
    title: 'Space Planning',
    desc: 'Ergonomic, code-compliant layouts engineered for flow, function and future flexibility.',
  },
]

const stats = [
  { value: '10+', label: 'Years of Excellence' },
  { value: '200+', label: 'Projects Delivered' },
  { value: '15+', label: 'Awards Won' },
  { value: '100%', label: 'No-Commission Policy' },
]

const processSteps = [
  { num: '01', title: 'Discovery', desc: 'Deep-dive consultation to understand your vision, lifestyle and aspirations.' },
  { num: '02', title: 'Concept', desc: 'Curated mood boards, space plans and 3-D renders that bring ideas to life.' },
  { num: '03', title: 'Design Development', desc: 'Material selections, bespoke detailing and full technical drawings.' },
  { num: '04', title: 'Execution', desc: 'Site supervision and vendor co-ordination to ensure flawless delivery.' },
]

const featuredProjects = [
  {
    id: 1,
    title: 'The Indigo Villa',
    category: 'Residential · Mumbai',
    // IMAGE SLOT: import indigoVilla from '../assets/projects/indigo-villa.jpg'
    // then add: backgroundImage: `url(${indigoVilla})` to the projectImgBox style
    src: null,
  },
  {
    id: 2,
    title: 'Aura Retail Flagship',
    category: 'Commercial · Delhi',
    src: null,
  },
  {
    id: 3,
    title: 'The Copper Penthouse',
    category: 'Residential · Pune',
    src: null,
  },
]

/* ─── Helpers ───────────────────────────────────── */
const Divider = ({ color }) => (
  <div style={{ width: '48px', height: '2px', background: color, margin: '1.2rem auto', borderRadius: '2px' }} />
)

/* ─── Component ─────────────────────────────────── */
const Home = () => {
  const theme = useTheme()

  const heroTextRef = useRef(null)
  const heroSubRef = useRef(null)
  const heroCTARef = useRef(null)
  const statsRef = useRef(null)
  const statItemsRef = useRef([])
  const serviceRefs = useRef([])
  const processRefs = useRef([])
  const projectRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroTextRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.3, ease: 'power3.out', delay: 0.2 })
      gsap.fromTo(heroSubRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: 0.55 })
      gsap.fromTo(heroCTARef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.85 })

      statItemsRef.current.forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: i * 0.12,
          scrollTrigger: { trigger: statsRef.current, start: 'top 80%' },
        })
      })
      serviceRefs.current.forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, y: 60 }, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: i * 0.1,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })
      processRefs.current.forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, x: -40 }, {
          opacity: 1, x: 0, duration: 0.8, ease: 'power2.out', delay: i * 0.12,
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      })
      projectRefs.current.forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, scale: 0.95 }, {
          opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out', delay: i * 0.15,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  const s = {
    page: {
      backgroundColor: theme.background,
      color: theme.primaryText,
      minHeight: 'calc(100vh - 64px)',
      overflowX: 'hidden',
      fontFamily: "'Cormorant Garamond', 'Cormorant', Georgia, serif",
    },
    hero: {
      position: 'relative', width: '100%', height: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
    },
    // IMAGE SLOT — Hero Background:
    // Import: import heroImg from '../assets/HomeHero.jpg'
    // Add to heroBg: backgroundImage: `url(${heroImg})`, backgroundSize: 'cover', backgroundPosition: 'center'
    heroBg: {
      position: 'absolute', inset: 0,
      backgroundColor: '#0d0d0d', // swap with backgroundImage once you have the asset
      backgroundSize: 'cover', backgroundPosition: 'center',
    },
    heroOverlay: {
      position: 'absolute', inset: 0,
      background: 'linear-gradient(135deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.48) 60%, rgba(220,143,52,0.08) 100%)',
    },
    heroContent: { position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 1.5rem', maxWidth: '900px' },
    heroEyebrow: {
      fontSize: 'clamp(0.78rem, 1.4vw, 0.98rem)', letterSpacing: '0.42em',
      textTransform: 'uppercase', color: theme.orangeText, fontWeight: '500',
      marginBottom: '1.4rem', fontFamily: "'Cormorant Garamond', serif", fontVariant: 'small-caps',
    },
    heroHeading: {
      fontSize: 'clamp(3.4rem, 8.5vw, 8rem)', fontWeight: '700', lineHeight: '1.02',
      letterSpacing: '0.04em', textTransform: 'uppercase', color: '#fff',
      margin: '0 0 1.6rem', fontFamily: "'Cormorant Garamond', serif", fontVariant: 'small-caps',
    },
    heroAccent: { color: theme.orangeText, fontStyle: 'italic' },
    heroSub: {
      fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)', lineHeight: '1.8',
      color: 'rgba(255,255,255,0.72)', maxWidth: '560px', margin: '0 auto 2.8rem',
      fontFamily: "'Cormorant Garamond', serif", fontWeight: '300', letterSpacing: '0.02em',
    },
    heroCTAWrap: { display: 'flex', gap: '1.2rem', justifyContent: 'center', flexWrap: 'wrap' },
    ctaPrimary: {
      display: 'inline-block', padding: '0.9rem 2.6rem',
      backgroundColor: theme.orangeBg, color: '#fff', textDecoration: 'none',
      fontSize: 'clamp(0.92rem, 1.5vw, 1.08rem)', fontWeight: '600',
      letterSpacing: '0.14em', textTransform: 'uppercase',
      fontFamily: "'Cormorant Garamond', serif",
      transition: 'transform 0.25s, box-shadow 0.25s',
      boxShadow: `0 4px 24px ${theme.orangeBg}55`,
    },
    ctaSecondary: {
      display: 'inline-block', padding: '0.9rem 2.6rem',
      border: `1px solid rgba(255,255,255,0.38)`, color: '#fff', textDecoration: 'none',
      fontSize: 'clamp(0.92rem, 1.5vw, 1.08rem)', fontWeight: '600',
      letterSpacing: '0.14em', textTransform: 'uppercase',
      fontFamily: "'Cormorant Garamond', serif",
      transition: 'border-color 0.25s, color 0.25s',
    },
    scrollHint: {
      position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
      zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: '0.5rem', color: 'rgba(255,255,255,0.38)',
      fontSize: '0.7rem', letterSpacing: '0.32em', textTransform: 'uppercase',
    },
    scrollLine: { width: '1px', height: '48px', background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)' },
    section: { maxWidth: '1280px', margin: '0 auto', padding: '100px 2rem' },
    sectionEyebrow: {
      textAlign: 'center', fontSize: 'clamp(0.76rem, 1.2vw, 0.92rem)',
      fontWeight: '600', letterSpacing: '0.38em', textTransform: 'uppercase',
      color: theme.orangeText, marginBottom: '1.2rem',
      fontFamily: "'Cormorant Garamond', serif", fontVariant: 'small-caps',
    },
    sectionHeading: {
      textAlign: 'center', fontSize: 'clamp(2.6rem, 5.5vw, 4.6rem)',
      fontWeight: '700', letterSpacing: '0.04em', textTransform: 'uppercase',
      color: theme.primaryText, marginBottom: '1.2rem',
      fontFamily: "'Cormorant Garamond', serif", fontVariant: 'small-caps', lineHeight: '1.1',
    },
    sectionDesc: {
      textAlign: 'center', fontSize: 'clamp(1.05rem, 1.7vw, 1.25rem)',
      lineHeight: '1.9', color: 'rgba(255,255,255,0.58)',
      maxWidth: '600px', margin: '0 auto 4rem',
      fontFamily: "'Cormorant Garamond', serif",
    },
    statsBar: {
      backgroundColor: `${theme.orangeBg}0a`,
      borderTop: `1px solid ${theme.orangeBg}33`,
      borderBottom: `1px solid ${theme.orangeBg}33`,
    },
    statsInner: {
      maxWidth: '1280px', margin: '0 auto',
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '1px', backgroundColor: `${theme.orangeBg}1a`,
    },
    statItem: {
      padding: '3.2rem 1.5rem', textAlign: 'center',
      backgroundColor: theme.background, transition: 'background 0.3s', cursor: 'default',
    },
    statValue: {
      fontSize: 'clamp(3rem, 5.5vw, 4.5rem)', fontWeight: '700',
      color: theme.orangeText, lineHeight: 1, display: 'block',
      fontFamily: "'Cormorant Garamond', serif",
    },
    statLabel: {
      fontSize: 'clamp(0.74rem, 1vw, 0.88rem)', fontWeight: '500',
      letterSpacing: '0.2em', textTransform: 'uppercase',
      marginTop: '0.6rem', opacity: 0.52, display: 'block',
      fontFamily: "'Cormorant Garamond', serif",
    },
    servicesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' },
    serviceCard: {
      padding: '2.8rem 2rem', border: `1px solid ${theme.orangeBg}20`,
      backgroundColor: `${theme.orangeBg}06`, transition: 'border-color 0.3s, background 0.3s, transform 0.3s', cursor: 'default',
    },
    serviceIcon: { fontSize: '2.4rem', marginBottom: '1.2rem', display: 'block' },
    serviceTitle: {
      fontSize: 'clamp(1.35rem, 2.2vw, 1.8rem)', fontWeight: '700',
      color: theme.primaryText, marginBottom: '0.8rem',
      fontFamily: "'Cormorant Garamond', serif", fontVariant: 'small-caps', letterSpacing: '0.04em',
    },
    serviceDesc: {
      fontSize: 'clamp(0.98rem, 1.5vw, 1.15rem)', lineHeight: '1.8',
      color: 'rgba(255,255,255,0.55)', fontFamily: "'Cormorant Garamond', serif",
    },
    projectsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' },
    projectCard: { position: 'relative', overflow: 'hidden', cursor: 'pointer' },
    // IMAGE SLOT — Project Cards:
    // Import your project images and add backgroundImage: `url(${img})` to projectImgBox
    projectImgBox: {
      width: '100%', paddingBottom: '130%',
      backgroundColor: '#2a2a2a', backgroundSize: 'cover', backgroundPosition: 'center',
      position: 'relative', overflow: 'hidden',
    },
    projectImgOverlay: {
      position: 'absolute', inset: 0,
      background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, transparent 55%)',
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '2rem 1.8rem',
    },
    projectCategory: {
      fontSize: 'clamp(0.68rem, 1vw, 0.8rem)', letterSpacing: '0.26em',
      textTransform: 'uppercase', color: theme.orangeText, marginBottom: '0.4rem',
      fontFamily: "'Cormorant Garamond', serif",
    },
    projectTitle: {
      fontSize: 'clamp(1.4rem, 2.6vw, 2rem)', fontWeight: '700', color: '#fff',
      fontFamily: "'Cormorant Garamond', serif", fontVariant: 'small-caps', letterSpacing: '0.04em',
    },
    processGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 0 },
    processStep: { padding: '3rem 2.5rem', position: 'relative' },
    processNum: {
      fontSize: 'clamp(3.2rem, 5.5vw, 5rem)', fontWeight: '700',
      color: `${theme.orangeBg}22`, lineHeight: 1,
      fontFamily: "'Cormorant Garamond', serif", display: 'block', marginBottom: '1rem',
    },
    processTitle: {
      fontSize: 'clamp(1.25rem, 1.9vw, 1.6rem)', fontWeight: '700',
      color: theme.primaryText, marginBottom: '0.8rem',
      fontFamily: "'Cormorant Garamond', serif", fontVariant: 'small-caps', letterSpacing: '0.04em',
    },
    processDesc: {
      fontSize: 'clamp(0.95rem, 1.4vw, 1.08rem)', lineHeight: '1.8',
      color: 'rgba(255,255,255,0.52)', fontFamily: "'Cormorant Garamond', serif",
    },
    testimonialSection: {
      backgroundColor: `${theme.orangeBg}08`,
      borderTop: `1px solid ${theme.orangeBg}22`, borderBottom: `1px solid ${theme.orangeBg}22`,
    },
    testimonialInner: { maxWidth: '820px', margin: '0 auto', padding: '100px 2rem', textAlign: 'center' },
    testimonialQuote: {
      fontSize: 'clamp(1.6rem, 3.8vw, 2.8rem)', fontWeight: '700', fontStyle: 'italic',
      lineHeight: '1.5', color: theme.primaryText, marginBottom: '2rem',
      fontFamily: "'Cormorant Garamond', serif",
    },
    testimonialAuthor: {
      fontSize: 'clamp(0.82rem, 1.2vw, 0.98rem)', letterSpacing: '0.28em',
      textTransform: 'uppercase', color: theme.orangeText,
      fontFamily: "'Cormorant Garamond', serif",
    },
    ctaBand: { textAlign: 'center', padding: '100px 2rem', maxWidth: '760px', margin: '0 auto' },
    footer: { backgroundColor: '#111111', borderTop: `1px solid ${theme.orangeBg}28` },
    footerInner: { maxWidth: '1280px', margin: '0 auto', padding: '64px 2rem 32px' },
    footerGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' },
    footerLogo: {
      fontSize: 'clamp(1.8rem, 2.8vw, 2.4rem)', fontWeight: '700', color: theme.primaryText,
      letterSpacing: '0.05em', marginBottom: '1rem',
      fontFamily: "'Cormorant Garamond', serif", fontVariant: 'small-caps',
    },
    footerTagline: {
      fontSize: 'clamp(0.92rem, 1.3vw, 1.05rem)', lineHeight: '1.8',
      color: 'rgba(255,255,255,0.42)', marginBottom: '1.5rem',
      fontFamily: "'Cormorant Garamond', serif",
    },
    footerColumnHeading: {
      fontSize: 'clamp(0.72rem, 1vw, 0.82rem)', letterSpacing: '0.32em',
      textTransform: 'uppercase', color: theme.orangeText, marginBottom: '1.2rem',
      fontFamily: "'Cormorant Garamond', serif", fontWeight: '600',
    },
    footerLink: {
      display: 'block', color: 'rgba(255,255,255,0.48)', textDecoration: 'none',
      fontSize: 'clamp(0.98rem, 1.3vw, 1.1rem)', lineHeight: '1',
      marginBottom: '0.85rem', fontFamily: "'Cormorant Garamond', serif", transition: 'color 0.2s',
    },
    footerBottom: {
      borderTop: `1px solid rgba(255,255,255,0.07)`, paddingTop: '1.8rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
    },
    footerCopy: {
      fontSize: 'clamp(0.82rem, 1vw, 0.9rem)', color: 'rgba(255,255,255,0.28)',
      fontFamily: "'Cormorant Garamond', serif",
    },
  }

  return (
    <>
      {/* Cormorant Garamond — closest Google Font to Columna Std Small Caps */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600;1,700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .home-cta-primary:hover  { transform:translateY(-2px); box-shadow:0 8px 32px ${theme.orangeBg}88 !important; }
        .home-cta-secondary:hover { border-color:${theme.orangeBg} !important; color:${theme.orangeText} !important; }
        .service-card:hover  { border-color:${theme.orangeBg}55 !important; background:${theme.orangeBg}0e !important; transform:translateY(-4px); }
        .project-card:hover .project-img-box { transform:scale(1.04); }
        .project-img-box { transition:transform 0.6s ease; }
        .footer-link:hover { color:${theme.orangeText} !important; }
        .stat-item:hover  { background:${theme.orangeBg}10 !important; }
        .scroll-line-anim { animation:scrollBounce 2s ease-in-out infinite; }
        @keyframes scrollBounce { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @media (max-width:768px) {
          .stats-inner { grid-template-columns:repeat(2,1fr) !important; }
          .process-step { border-right:none !important; border-bottom:1px solid ${theme.orangeBg}22; }
          .footer-bottom { flex-direction:column; text-align:center; }
        }
        @media (max-width:480px) {
          .stats-inner { grid-template-columns:1fr !important; }
        }
      `}</style>

      <div style={s.page}>

        {/* ══ HERO ══════════════════════════════════════════ */}
        <section style={s.hero}>
          {/* IMAGE SLOT — Hero BG: add backgroundImage once asset is ready */}
          <div style={s.heroBg} />
          <div style={s.heroOverlay} />

          <div ref={heroTextRef} style={s.heroContent}>
            <p style={s.heroEyebrow}>Award-Winning Interior Design Studio</p>
            <h1 style={s.heroHeading}>
              Spaces That<br />
              <span style={s.heroAccent}>Speak</span> Volumes
            </h1>
            <p ref={heroSubRef} style={s.heroSub}>
              MS Atelier crafts living environments that fuse avant-garde aesthetics
              with meticulous engineering — designed for the discerning few.
            </p>
            <div ref={heroCTARef} style={s.heroCTAWrap}>
              <Link to="/projects" style={s.ctaPrimary} className="home-cta-primary">View Our Work</Link>
              <Link to="/contact" style={s.ctaSecondary} className="home-cta-secondary">Get in Touch</Link>
            </div>
          </div>

          <div style={s.scrollHint}>
            <div style={s.scrollLine} className="scroll-line-anim" />
            <span>Scroll</span>
          </div>
        </section>

        {/* ══ STATS BAR ══════════════════════════════════════ */}
        <div style={s.statsBar} ref={statsRef}>
          <div style={s.statsInner} className="stats-inner">
            {stats.map(({ value, label }, i) => (
              <div
                key={label}
                ref={el => (statItemsRef.current[i] = el)}
                style={s.statItem}
                className="stat-item"
              >
                <span style={s.statValue}>{value}</span>
                <span style={s.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ══ SERVICES ═══════════════════════════════════════ */}
        <section>
          <div style={s.section}>
            <p style={s.sectionEyebrow}>What We Do</p>
            <h2 style={s.sectionHeading}>Our Services</h2>
            <p style={s.sectionDesc}>
              From the first sketch to the final reveal, we manage every facet
              of your interior journey with precision and passion.
            </p>
            <div style={s.servicesGrid}>
              {services.map((svc, i) => (
                <div
                  key={svc.title}
                  ref={el => (serviceRefs.current[i] = el)}
                  style={s.serviceCard}
                  className="service-card"
                >
                  <span style={s.serviceIcon}>{svc.icon}</span>
                  <h3 style={s.serviceTitle}>{svc.title}</h3>
                  <p style={s.serviceDesc}>{svc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ FEATURED PROJECTS ══════════════════════════════ */}
        <section style={{ backgroundColor: '#161616' }}>
          <div style={s.section}>
            <p style={s.sectionEyebrow}>Portfolio</p>
            <h2 style={s.sectionHeading}>Featured Projects</h2>
            <p style={s.sectionDesc}>
              A curated selection of spaces where bold vision meets meticulous craft.
            </p>
            <div style={s.projectsGrid}>
              {featuredProjects.map((proj, i) => (
                <div
                  key={proj.id}
                  ref={el => (projectRefs.current[i] = el)}
                  style={s.projectCard}
                  className="project-card"
                >
                  {/* IMAGE SLOT: add backgroundImage: `url(${yourImport})` below */}
                  <div style={s.projectImgBox} className="project-img-box">
                    {/* Remove this label once images are added */}
                    <div style={{
                      position: 'absolute', inset: 0, display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      color: 'rgba(255,255,255,0.1)', fontSize: '0.8rem',
                      letterSpacing: '0.2em', textTransform: 'uppercase',
                      fontFamily: "'Cormorant Garamond', serif",
                    }}>
                      Image · {proj.title}
                    </div>
                    <div style={s.projectImgOverlay}>
                      <span style={s.projectCategory}>{proj.category}</span>
                      <span style={s.projectTitle}>{proj.title}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
              <Link to="/projects" style={s.ctaSecondary} className="home-cta-secondary">
                View All Projects
              </Link>
            </div>
          </div>
        </section>

        {/* ══ PROCESS ════════════════════════════════════════ */}
        <section>
          <div style={s.section}>
            <p style={s.sectionEyebrow}>How We Work</p>
            <h2 style={s.sectionHeading}>Our Process</h2>
            <p style={s.sectionDesc}>
              A structured, transparent methodology — because great design
              is as much about the journey as the destination.
            </p>
            <div style={s.processGrid}>
              {processSteps.map((step, i) => (
                <div
                  key={step.num}
                  ref={el => (processRefs.current[i] = el)}
                  style={{
                    ...s.processStep,
                    borderRight: i < processSteps.length - 1 ? `1px solid ${theme.orangeBg}22` : 'none',
                  }}
                  className="process-step"
                >
                  <span style={s.processNum}>{step.num}</span>
                  <div style={{ width: '32px', height: '2px', backgroundColor: theme.orangeBg, marginBottom: '1.2rem' }} />
                  <h3 style={s.processTitle}>{step.title}</h3>
                  <p style={s.processDesc}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ TESTIMONIAL ════════════════════════════════════ */}
        <div style={s.testimonialSection}>
          <div style={s.testimonialInner}>
            <Divider color={theme.orangeBg} />
            <blockquote style={s.testimonialQuote}>
              "A Room Should Never Allow The Eyes To Settle In One Place."
            </blockquote>
            <Divider color={theme.orangeBg} />
            <p style={s.testimonialAuthor}>— Mansi Shah, Principal Designer</p>
          </div>
        </div>

        {/* ══ CTA BAND ═══════════════════════════════════════ */}
        <section>
          <div style={s.ctaBand}>
            <p style={s.sectionEyebrow}>Ready to Begin?</p>
            <h2 style={{ ...s.sectionHeading, marginBottom: '1rem' }}>
              Let's Design Your<br />
              <span style={{ color: theme.orangeText, fontStyle: 'italic' }}>Dream Space</span>
            </h2>
            <p style={{ ...s.sectionDesc, marginBottom: '2.8rem' }}>
              Share your vision with us and we'll craft an environment that exceeds every expectation.
            </p>
            <Link to="/contact" style={s.ctaPrimary} className="home-cta-primary">
              Start a Conversation
            </Link>
          </div>
        </section>

        {/* ══ FOOTER ═════════════════════════════════════════ */}
        <footer style={s.footer}>
          <div style={s.footerInner}>
            <div style={s.footerGrid}>

              {/* Brand */}
              <div>
                <div style={s.footerLogo}>
                  MS <span style={{ color: theme.orangeText }}>Atelier</span>
                </div>
                <p style={s.footerTagline}>
                  Multidisciplinary design studio led by Mansi Shah &amp; Soham Vanra.
                  Bold, fervid, sophisticated.
                </p>
                {/* IMAGE SLOT: awards badge / studio logo here */}
              </div>

              {/* Navigation */}
              <div>
                <p style={s.footerColumnHeading}>Navigation</p>
                {[
                  { label: 'Home', path: '/' },
                  { label: 'Projects', path: '/projects' },
                  { label: 'Team', path: '/team' },
                  { label: 'Awards', path: '/awards' },
                  { label: 'About Us', path: '/about' },
                ].map(({ label, path }) => (
                  <Link key={label} to={path} style={s.footerLink} className="footer-link">{label}</Link>
                ))}
              </div>

              {/* Services */}
              <div>
                <p style={s.footerColumnHeading}>Services</p>
                {['Residential Design', 'Commercial Spaces', 'Concept & Styling', 'Space Planning'].map(svc => (
                  <span key={svc} style={{ ...s.footerLink, cursor: 'default' }}>{svc}</span>
                ))}
              </div>

              {/* Contact */}
              <div>
                <p style={s.footerColumnHeading}>Contact</p>
                {/* IMAGE SLOT: replace placeholder text below with real address */}
                <p style={{ ...s.footerTagline, marginBottom: '0.6rem' }}>
                  Studio address line 1,<br />
                  City, State — PIN
                </p>
                <a href="tel:+910000000000" style={s.footerLink} className="footer-link">+91 00000 00000</a>
                <a href="mailto:hello@msatelier.in" style={s.footerLink} className="footer-link">hello@msatelier.in</a>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.2rem' }}>
                  {['Instagram', 'Houzz', 'LinkedIn'].map(social => (
                    <a
                      key={social}
                      href="#"
                      style={{
                        fontSize: '0.74rem', letterSpacing: '0.16em', textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.32)', textDecoration: 'none',
                        fontFamily: "'Cormorant Garamond', serif", transition: 'color 0.2s',
                      }}
                      className="footer-link"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div style={s.footerBottom} className="footer-bottom">
              <p style={s.footerCopy}>© {new Date().getFullYear()} MS Atelier. All rights reserved.</p>
              <p style={s.footerCopy}>Designed with intention. Built with precision.</p>
            </div>
          </div>
        </footer>

      </div>
    </>
  )
}

export default Home
