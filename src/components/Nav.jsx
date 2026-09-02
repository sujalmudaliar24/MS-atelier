import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const FONT = "'Cormorant Garamond', 'Cormorant', Georgia, serif"

const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'Team', path: '/team' },
    { label: 'Awards', path: '/awards' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
]

const Nav = () => {
    const theme = useTheme()
    const location = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)

    const isActive = (path) =>
        path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

    const navStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        backgroundColor: theme.background,
        borderBottom: `1px solid ${theme.orangeBg}33`,
        backdropFilter: 'blur(12px)',
    }

    const innerStyle = {
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 2rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    }

    const logoStyle = {
        color: theme.primaryText,
        fontSize: '1.9rem',
        fontWeight: '700',
        letterSpacing: '0.08em',
        textDecoration: 'none',
        userSelect: 'none',
        fontFamily: FONT,
        fontVariant: 'small-caps',
    }

    const linkStyle = (path) => ({
        color: isActive(path) ? theme.orangeText : theme.primaryText,
        textDecoration: 'none',
        fontSize: '1.05rem',
        fontWeight: isActive(path) ? '600' : '400',
        letterSpacing: '0.08em',
        padding: '0.4rem 0.85rem',
        borderRadius: '6px',
        backgroundColor: isActive(path) ? `${theme.orangeBg}20` : 'transparent',
        transition: 'color 0.2s, background 0.2s',
        display: 'inline-block',
        fontFamily: FONT,
        fontVariant: 'small-caps',
    })

    const ctaStyle = {
        backgroundColor: theme.orangeBg,
        color: '#fff',
        padding: '0.45rem 1.3rem',
        borderRadius: '6px',
        fontWeight: '600',
        fontSize: '1.05rem',
        letterSpacing: '0.1em',
        textDecoration: 'none',
        display: 'inline-block',
        transition: 'opacity 0.2s, transform 0.2s',
        fontFamily: FONT,
        fontVariant: 'small-caps',
    }

    const mobileLinkStyle = (path) => ({
        color: isActive(path) ? theme.orangeText : theme.primaryText,
        textDecoration: 'none',
        fontSize: '1.3rem',
        fontWeight: isActive(path) ? '600' : '400',
        letterSpacing: '0.1em',
        padding: '0.6rem 0.5rem',
        display: 'block',
        borderRadius: '6px',
        fontFamily: FONT,
        fontVariant: 'small-caps',
    })

    return (
        <>
        {/* Cormorant Garamond — matches Home page display font */}
        <link
            href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600;1,700&display=swap"
            rel="stylesheet"
        />
        <header style={navStyle}>
            <div style={innerStyle}>
                {/* Logo */}
                <Link to="/" style={logoStyle}>
                    MS<span style={{ color: theme.orangeText }}> Atelier</span>
                </Link>

                {/* Desktop links */}
                <ul style={{ display: 'flex', gap: '0.25rem', alignItems: 'center', listStyle: 'none', margin: 0, padding: 0 }} className="nav-desktop-links">
                    {navLinks.map(({ label, path }) =>
                        label === 'Contact Us' ? (
                            <li key={label}>
                                <Link to={path} style={ctaStyle}>
                                    {label}
                                </Link>
                            </li>
                        ) : (
                            <li key={label}>
                                <Link to={path} style={linkStyle(path)}>
                                    {label}
                                </Link>
                            </li>
                        )
                    )}
                </ul>

                {/* Hamburger */}
                <button
                    id="nav-hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    style={{ display: 'none', flexDirection: 'column', gap: '5px', cursor: 'pointer', background: 'none', border: 'none', padding: '4px' }}
                >
                    <span style={{ width: '24px', height: '2px', backgroundColor: theme.primaryText, borderRadius: '2px', display: 'block' }} />
                    <span style={{ width: '24px', height: '2px', backgroundColor: theme.primaryText, borderRadius: '2px', display: 'block' }} />
                    <span style={{ width: '24px', height: '2px', backgroundColor: theme.primaryText, borderRadius: '2px', display: 'block' }} />
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div style={{ backgroundColor: theme.background, borderTop: `1px solid ${theme.orangeBg}33`, padding: '1rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {navLinks.map(({ label, path }) => (
                        <Link
                            key={label}
                            to={path}
                            style={mobileLinkStyle(path)}
                            onClick={() => setMenuOpen(false)}
                        >
                            {label}
                        </Link>
                    ))}
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          #nav-hamburger { display: flex !important; }
          .nav-desktop-links { display: none !important; }
        }
      `}</style>
        </header>
        </>
    )
}

export default Nav