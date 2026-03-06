import React, { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import aboutHero from '../assets/AboutHero.png'

gsap.registerPlugin(ScrollTrigger)

const stats = [
    { value: '10+', label: 'Years of Excellence' },
    { value: '200+', label: 'Projects Delivered' },
    { value: '15+', label: 'Awards Won' },
    { value: '100%', label: 'No-Commission Policy' },
]

const paragraphs = [
    {
        heading: null,
        html: (
            <>
                <strong>MS Atelier</strong> is a multidisciplinary and multi award winning design firm led by{' '}
                <strong>Principal Designer Mansi Shah</strong> and <strong>Soham Vanra</strong>. The firm is built on
                the collective strength of Mansi Shah and Soham Vanra, whose partnership represents the perfect
                intersection of Art and Engineering. Together, they have built a practice that doesn't just design
                space, it engineers lifestyles. With a footprint that extends across the major metros and hidden gems
                of India, they have proven that great design is a universal language that can be adapted to any
                climate, culture, or commercial need.
            </>
        ),
    },
    {
        heading: 'Our Story',
        html: (
            <>
                The story of Mansi &amp; Soham began years ago with a simple realization — the Indian landscape was
                evolving, and clients were seeking more than just aesthetics. They were seeking identity. What started
                as a boutique studio has matured into an award-winning, multi-disciplinary powerhouse. Over the last
                few years, the firm has navigated the complexities of high-stakes projects, from the intricate
                custom-detailing of High-End Villas to the high-traffic demands of Retail, Hospitality &amp; Luxury
                commercial spaces. Design enthusiast strives the design approach that is bold, fervid and
                sophisticated.
            </>
        ),
    },
    {
        heading: 'Our Approach',
        html: (
            <>
                Mansi &amp; Soham are personally involved in every project, with the client throughout every stage
                from inception. Our designers constantly strive to deliver projects that stand out through a distinct
                fusion of avant-garde design, meticulous detailing, and the latest technology. To remain at the
                forefront of an ever-evolving global market, we place intensive research at the heart of our creative
                process.
            </>
        ),
    },
    {
        heading: 'Our Promise',
        html: (
            <>
                The firm's core USP lies in our commitment to ethical service, anchored by a strict{' '}
                <strong>No-Commission Policy</strong>. This ensures a completely transparent ecosystem, fostering
                long-term trust and protecting our clients' best interests. We ensure that the only thing we are
                'selling' is excellence.
            </>
        ),
    },
]

const AboutUs = () => {
    const theme = useTheme()
    const heroRef = useRef(null)
    const heroImgRef = useRef(null)
    const quoteRef = useRef(null)
    const statsRef = useRef(null)
    const statItemsRef = useRef([])
    const sectionHeadingRef = useRef(null)
    const paraRefs = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax hero image on scroll
            gsap.to(heroImgRef.current, {
                yPercent: 25,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            })

            // Quote fade + rise on load
            gsap.fromTo(
                quoteRef.current,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.3 }
            )

            // Stats counter-style entrance
            statItemsRef.current.forEach((el, i) => {
                gsap.fromTo(
                    el,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                        ease: 'power2.out',
                        delay: i * 0.12,
                        scrollTrigger: {
                            trigger: statsRef.current,
                            start: 'top 80%',
                        },
                    }
                )
            })

            // Section heading
            gsap.fromTo(
                sectionHeadingRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionHeadingRef.current,
                        start: 'top 85%',
                    },
                }
            )

            // Paragraphs staggered entrance
            paraRefs.current.forEach((el, i) => {
                gsap.fromTo(
                    el,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.9,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 88%',
                        },
                    }
                )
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
        },
        // ── Hero ──
        hero: {
            position: 'relative',
            width: '100%',
            height: '80vh',
            overflow: 'hidden',
        },
        heroImg: {
            width: '100%',
            height: '120%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
            willChange: 'transform',
        },
        heroOverlay: {
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)',
        },
        quoteWrap: {
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 8%',
            textAlign: 'center',
        },
        quote: {
            color: '#fff',
            fontSize: 'clamp(1.8rem, 4.5vw, 3.4rem)',
            fontWeight: '800',
            lineHeight: '1.2',
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            textShadow: '0 4px 24px rgba(0,0,0,0.7)',
            margin: 0,
            fontStyle: 'italic',
        },
        // ── Stats bar ──
        statsBar: {
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1px',
            backgroundColor: `${theme.orangeBg}22`,
            borderTop: `1px solid ${theme.orangeBg}44`,
            borderBottom: `1px solid ${theme.orangeBg}44`,
        },
        statItem: {
            padding: '2.8rem 1.5rem',
            textAlign: 'center',
            transition: 'background 0.3s',
            cursor: 'default',
        },
        statValue: {
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '800',
            color: theme.orangeText,
            lineHeight: 1,
            display: 'block',
        },
        statLabel: {
            fontSize: '0.78rem',
            fontWeight: '500',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginTop: '0.5rem',
            opacity: 0.65,
            display: 'block',
        },
        // ── Content ──
        content: {
            maxWidth: '900px',
            margin: '0 auto',
            padding: '80px 2rem 100px',
        },
        sectionHeading: {
            textAlign: 'center',
            fontSize: '0.8rem',
            fontWeight: '600',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: theme.orangeText,
            marginBottom: '3.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            justifyContent: 'center',
        },
        headingLine: {
            flex: 1,
            maxWidth: '80px',
            height: '1px',
            backgroundColor: `${theme.orangeBg}66`,
        },
        paraBlock: {
            marginBottom: '3.5rem',
        },
        paraHeading: {
            fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
            fontWeight: '700',
            color: theme.orangeText,
            marginBottom: '1rem',
            letterSpacing: '0.02em',
        },
        paraText: {
            fontSize: 'clamp(1rem, 1.5vw, 1.13rem)',
            lineHeight: '1.95',
            color: theme.primaryText,
            opacity: 0.88,
        },
        // ── Signature ──
        signature: {
            marginTop: '4rem',
            padding: '2rem 2.5rem',
            borderLeft: `4px solid ${theme.orangeBg}`,
            backgroundColor: `${theme.orangeBg}0d`,
            borderRadius: '0 8px 8px 0',
        },
        sigText: {
            fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
            fontStyle: 'italic',
            lineHeight: '1.8',
            margin: 0,
            opacity: 0.9,
        },
        sigAuthor: {
            marginTop: '0.75rem',
            fontSize: '0.9rem',
            fontWeight: '600',
            color: theme.orangeText,
            letterSpacing: '0.08em',
        },
    }

    return (
        <div style={s.page}>

            {/* ── Hero ───────────────────────────────────── */}
            <div ref={heroRef} style={s.hero}>
                <img ref={heroImgRef} src={aboutHero} alt="MS Atelier Studio" style={s.heroImg} />
                <div style={s.heroOverlay} />
                <div style={s.quoteWrap}>
                    <h1 ref={quoteRef} style={s.quote}>
                        "A Room Should Never Allow The Eyes To Settle In One Place"
                    </h1>
                </div>
            </div>

            {/* ── Stats bar ──────────────────────────────── */}
            <div ref={statsRef} style={s.statsBar}>
                {stats.map(({ value, label }, i) => (
                    <div
                        key={label}
                        ref={el => (statItemsRef.current[i] = el)}
                        style={s.statItem}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = `${theme.orangeBg}12`)}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                        <span style={s.statValue}>{value}</span>
                        <span style={s.statLabel}>{label}</span>
                    </div>
                ))}
            </div>

            {/* ── Body content ───────────────────────────── */}
            <div style={s.content}>
                <div ref={sectionHeadingRef} style={s.sectionHeading}>
                    <span style={s.headingLine} />
                    About the Firm
                    <span style={s.headingLine} />
                </div>

                {paragraphs.map(({ heading, html }, i) => (
                    <div
                        key={i}
                        ref={el => (paraRefs.current[i] = el)}
                        style={s.paraBlock}
                    >
                        {heading && <h3 style={s.paraHeading}>{heading}</h3>}
                        <p style={s.paraText}>{html}</p>
                    </div>
                ))}

                {/* Signature */}
                <div
                    ref={el => (paraRefs.current[paragraphs.length] = el)}
                    style={s.signature}
                >
                    <p style={s.sigText}>
                        We ensure that the only thing we are 'selling' is excellence.
                    </p>
                    <p style={s.sigAuthor}>— Mansi &amp; Soham</p>
                </div>
            </div>
        </div>
    )
}

export default AboutUs
