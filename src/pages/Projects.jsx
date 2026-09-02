import React, { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

const FONT = "'Cormorant Garamond', 'Cormorant', Georgia, serif"

/* ─── Category definitions ──────────────────────────────────────────── */
const CATEGORIES = [
  {
    id: 'villa',
    label: 'Villa',
    subtitle: 'Luxury Private Residences',
    count: 6,
    // skeleton aspect: tall portrait card
    aspect: '125%',
  },
  {
    id: 'residential',
    label: 'Residential',
    subtitle: 'Apartments & Homes',
    count: 8,
    aspect: '125%',
  },
  {
    id: 'restaurants-cafes',
    label: 'Restaurants & Cafés',
    subtitle: 'Dining & Social Spaces',
    count: 5,
    aspect: '125%',
  },
  {
    id: 'commercial',
    label: 'Commercial',
    subtitle: 'Offices & Retail',
    count: 7,
    aspect: '125%',
  },
]

/* Placeholder project entries per category */
const PROJECTS = {
  villa: [
    { id: 1, title: 'The Indigo Villa', location: 'Mumbai' },
    { id: 2, title: 'Serene Heights', location: 'Lonavala' },
    { id: 3, title: 'Casa Del Vento', location: 'Goa' },
    { id: 4, title: 'Amber Retreat', location: 'Pune' },
    { id: 5, title: 'White Orchid Villa', location: 'Ahmedabad' },
    { id: 6, title: 'The Stone Nest', location: 'Alibag' },
  ],
  residential: [
    { id: 1, title: 'The Copper Penthouse', location: 'Pune' },
    { id: 2, title: 'Ivory Skies Apartment', location: 'Mumbai' },
    { id: 3, title: 'Sage Living', location: 'Bengaluru' },
    { id: 4, title: 'Studio Noir', location: 'Delhi' },
    { id: 5, title: 'The Blush Residence', location: 'Hyderabad' },
    { id: 6, title: 'Loft 204', location: 'Chennai' },
    { id: 7, title: 'Terrazzo House', location: 'Jaipur' },
    { id: 8, title: 'Opal Flats', location: 'Surat' },
  ],
  'restaurants-cafes': [
    { id: 1, title: 'Aura Dining', location: 'Delhi' },
    { id: 2, title: 'Café Celeste', location: 'Mumbai' },
    { id: 3, title: 'Ember & Ash', location: 'Bengaluru' },
    { id: 4, title: 'The Glass Kettle', location: 'Pune' },
    { id: 5, title: 'Saffron Lounge', location: 'Goa' },
  ],
  commercial: [
    { id: 1, title: 'Aura Retail Flagship', location: 'Delhi' },
    { id: 2, title: 'Nexus Office Tower', location: 'Mumbai' },
    { id: 3, title: 'The Prism Showroom', location: 'Ahmedabad' },
    { id: 4, title: 'Velvet Boutique', location: 'Jaipur' },
    { id: 5, title: 'Slate Co-working', location: 'Bengaluru' },
    { id: 6, title: 'Arc Headquarters', location: 'Chennai' },
    { id: 7, title: 'The Gallery Pavilion', location: 'Pune' },
  ],
}

/* ─── Skeleton shimmer block ────────────────────────────────────────── */
const Shimmer = ({ style = {} }) => (
  <div
    style={{
      background: 'linear-gradient(90deg, #2a2a2a 25%, #333 50%, #2a2a2a 75%)',
      backgroundSize: '400% 100%',
      animation: 'shimmer 1.6s ease-in-out infinite',
      borderRadius: '3px',
      ...style,
    }}
  />
)

/* ─── Category "poster" skeleton card ───────────────────────────────── */
const CategoryCard = ({ cat, onClick, theme }) => {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        cursor: 'pointer',
        overflow: 'hidden',
        border: `1px solid ${hovered ? theme.orangeBg + '55' : theme.orangeBg + '18'}`,
        transition: 'border-color 0.35s, transform 0.35s, box-shadow 0.35s',
        transform: hovered ? 'translateY(-6px)' : 'none',
        boxShadow: hovered ? `0 20px 48px rgba(0,0,0,0.5), 0 0 0 1px ${theme.orangeBg}30` : '0 4px 16px rgba(0,0,0,0.3)',
      }}
    >
      {/* Skeleton image area */}
      <div style={{ position: 'relative', paddingBottom: cat.aspect, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, #262626 25%, #303030 50%, #262626 75%)',
          backgroundSize: '400% 100%',
          animation: 'shimmer 1.8s ease-in-out infinite',
        }} />

        {/* Hover overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: hovered
            ? `linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)`
            : `linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)`,
          transition: 'background 0.4s',
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '2rem 1.8rem',
        }}>
          {/* Project count badge */}
          <span style={{
            position: 'absolute', top: '1.2rem', right: '1.2rem',
            fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: theme.orangeText, fontFamily: FONT,
            backgroundColor: 'rgba(0,0,0,0.55)',
            padding: '0.3rem 0.7rem',
            border: `1px solid ${theme.orangeBg}44`,
          }}>
            {cat.count} Projects
          </span>

          {/* Title */}
          <p style={{
            fontSize: '0.72rem', letterSpacing: '0.32em', textTransform: 'uppercase',
            color: theme.orangeText, marginBottom: '0.35rem', fontFamily: FONT,
          }}>
            {cat.subtitle}
          </p>
          <h3 style={{
            fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: '700',
            color: '#fff', fontFamily: FONT, fontVariant: 'small-caps',
            letterSpacing: '0.06em', margin: 0, lineHeight: 1.1,
          }}>
            {cat.label}
          </h3>

          {/* Animated arrow */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.6rem',
            marginTop: '1rem', color: theme.orangeText, fontFamily: FONT,
            fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.3s, transform 0.3s',
          }}>
            <span>Explore</span>
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
              <path d="M0 5H14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Individual project skeleton tile ─────────────────────────────── */
const ProjectTile = ({ project, theme, index }) => {
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), index * 80)
    return () => clearTimeout(t)
  }, [index])

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative', overflow: 'hidden',
        cursor: 'pointer',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease, transform 0.5s ease, border-color 0.3s, box-shadow 0.3s`,
        border: `1px solid ${hovered ? theme.orangeBg + '44' : theme.orangeBg + '14'}`,
        boxShadow: hovered ? `0 12px 32px rgba(0,0,0,0.45)` : 'none',
      }}
    >
      {/* Skeleton image */}
      <div style={{ position: 'relative', paddingBottom: '115%' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, #242424 25%, #2e2e2e 50%, #242424 75%)',
          backgroundSize: '400% 100%',
          animation: `shimmer 1.6s ease-in-out ${index * 0.07}s infinite`,
        }} />

        {/* Overlay with title */}
        <div style={{
          position: 'absolute', inset: 0,
          background: hovered
            ? 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.15) 65%, transparent 100%)'
            : 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 55%)',
          transition: 'background 0.4s',
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '1.5rem 1.4rem',
        }}>
          <p style={{
            fontSize: '0.66rem', letterSpacing: '0.24em', textTransform: 'uppercase',
            color: theme.orangeText, marginBottom: '0.28rem', fontFamily: FONT,
          }}>
            {project.location}
          </p>
          <h4 style={{
            fontSize: 'clamp(1.1rem, 1.8vw, 1.55rem)', fontWeight: '700',
            color: '#fff', fontFamily: FONT, fontVariant: 'small-caps',
            letterSpacing: '0.05em', margin: 0, lineHeight: 1.1,
          }}>
            {project.title}
          </h4>

          {/* Skeleton "lines" representing metadata — shown on hover */}
          <div style={{
            marginTop: '0.8rem',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(6px)',
            transition: 'opacity 0.3s, transform 0.3s',
          }}>
            <Shimmer style={{ height: '6px', width: '60%', marginBottom: '6px', borderRadius: '2px' }} />
            <Shimmer style={{ height: '6px', width: '40%', borderRadius: '2px' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Back button ───────────────────────────────────────────────────── */
const BackBtn = ({ onClick, theme }) => (
  <button
    onClick={onClick}
    style={{
      display: 'inline-flex', alignItems: 'center', gap: '0.55rem',
      background: 'none', border: `1px solid ${theme.orangeBg}44`,
      color: theme.orangeText, padding: '0.55rem 1.4rem',
      cursor: 'pointer', fontFamily: FONT, fontVariant: 'small-caps',
      fontSize: '0.95rem', letterSpacing: '0.16em', textTransform: 'uppercase',
      marginBottom: '3rem', transition: 'border-color 0.2s, background 0.2s',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = theme.orangeBg; e.currentTarget.style.backgroundColor = theme.orangeBg + '12' }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = theme.orangeBg + '44'; e.currentTarget.style.backgroundColor = 'transparent' }}
  >
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
      <path d="M14 5H0M4 1L0 5l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    All Categories
  </button>
)

/* ─── Main page ─────────────────────────────────────────────────────── */
const Projects = () => {
  const theme = useTheme()
  const [activeCategory, setActiveCategory] = useState(null) // null = grid view
  const [entering, setEntering] = useState(false)

  const handleCategoryClick = (cat) => {
    setEntering(true)
    setTimeout(() => {
      setActiveCategory(cat)
      setEntering(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 260)
  }

  const handleBack = () => {
    setEntering(true)
    setTimeout(() => {
      setActiveCategory(null)
      setEntering(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 260)
  }

  const activeCat = CATEGORIES.find(c => c.id === activeCategory)

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600;1,700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .page-transition {
          animation: fadeSlideIn 0.45s ease both;
        }
        /* responsive grids */
        @media (max-width: 900px) {
          .cat-grid  { grid-template-columns: repeat(2, 1fr) !important; }
          .proj-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .cat-grid  { grid-template-columns: 1fr !important; }
          .proj-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <main style={{
        minHeight: 'calc(100vh - 64px)',
        backgroundColor: theme.background,
        color: theme.primaryText,
        opacity: entering ? 0 : 1,
        transform: entering ? 'translateY(12px)' : 'none',
        transition: 'opacity 0.25s ease, transform 0.25s ease',
      }}>

        {/* ── Page header ── */}
        <div style={{
          maxWidth: '1280px', margin: '0 auto',
          padding: '72px 2rem 0',
        }}>
          {/* eyebrow */}
          <p style={{
            fontSize: 'clamp(0.74rem, 1.2vw, 0.9rem)',
            letterSpacing: '0.4em', textTransform: 'uppercase',
            color: theme.orangeText, fontFamily: FONT,
            fontWeight: '600', marginBottom: '1rem', fontVariant: 'small-caps',
          }}>
            {activeCategory ? activeCat.subtitle : 'Our Work'}
          </p>

          {/* title */}
          <h1 style={{
            fontSize: 'clamp(3rem, 7vw, 6.5rem)', fontWeight: '700',
            color: theme.primaryText, fontFamily: FONT,
            fontVariant: 'small-caps', letterSpacing: '0.05em',
            lineHeight: 1.05, margin: '0 0 1rem',
          }}>
            {activeCategory ? activeCat.label : 'Projects'}
          </h1>

          {/* divider */}
          <div style={{
            width: '48px', height: '2px',
            backgroundColor: theme.orangeBg,
            marginBottom: activeCategory ? '2.5rem' : '3.5rem',
          }} />

          {/* description */}
          {!activeCategory && (
            <p style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.3rem)', lineHeight: '1.9',
              color: 'rgba(255,255,255,0.55)', maxWidth: '560px',
              fontFamily: FONT, marginBottom: '4rem',
            }}>
              Select a category to explore our portfolio of award-winning
              interiors — each space a testament to bold design and meticulous craft.
            </p>
          )}
        </div>

        {/* ── Content area ── */}
        <div
          className="page-transition"
          key={activeCategory}          // re-mounts + re-animates on switch
          style={{
            maxWidth: '1280px', margin: '0 auto',
            padding: '0 2rem 100px',
          }}
        >

          {/* ════ CATEGORY GRID ════ */}
          {!activeCategory && (
            <div
              className="cat-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1.5rem',
              }}
            >
              {CATEGORIES.map((cat) => (
                <CategoryCard
                  key={cat.id}
                  cat={cat}
                  theme={theme}
                  onClick={() => handleCategoryClick(cat.id)}
                />
              ))}
            </div>
          )}

          {/* ════ PROJECT GRID ════ */}
          {activeCategory && (
            <>
              <BackBtn onClick={handleBack} theme={theme} />

              {/* project count line */}
              <p style={{
                fontSize: '0.82rem', letterSpacing: '0.22em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
                fontFamily: FONT, marginBottom: '2.5rem',
              }}>
                {PROJECTS[activeCategory].length} Projects
              </p>

              <div
                className="proj-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1.4rem',
                }}
              >
                {PROJECTS[activeCategory].map((proj, i) => (
                  <ProjectTile
                    key={proj.id}
                    project={proj}
                    theme={theme}
                    index={i}
                  />
                ))}
              </div>
            </>
          )}
        </div>

      </main>
    </>
  )
}

export default Projects
