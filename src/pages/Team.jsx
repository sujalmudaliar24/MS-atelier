import React, { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import teamHero from '../assets/TeamHero.png'

gsap.registerPlugin(ScrollTrigger)

const directors = [
    {
        name: 'Mansi Shah',
        title: 'Principal Designer',
        tag: 'Sensory Luxury',
        bio: [
            'Mansi Shah is the creative heartbeat of the firm. She has earned a reputation for creating spaces that are emotionally resonant and intellectually deep.',
            'Her approach to design is rooted in "Sensory Luxury" — the belief that a space should not just look beautiful in a photograph but must feel extraordinary to inhabit.',
            'She strongly believes that a person is a sum of their experiences, and that design strategy starts with human experience.',
        ],
        initial: 'M',
    },
    {
        name: 'Soham Vanra',
        title: 'Principal Designer',
        tag: 'Spatial Intelligence',
        bio: [
            'Soham Vanra is the driving force behind the firm\'s operational excellence and technical precision. His approach is deeply rooted in Spatial Intelligence.',
            'He views an interior not just as a visual composition, but as a complex machine that must run flawlessly. He likes to describe his designs as "Modern and Ingenious."',
            'He\'s also a firm believer that good client relationships improve the creative process and execute a masterpiece.',
        ],
        initial: 'S',
    },
]

const teamParas = [
    'We believe that the best design tools are those that allow us to communicate more clearly with our clients. Our team is a "tech-forward" powerhouse, fluent in an ever-evolving suite of design software and visualization applications.',
    'This cross-pollination of ideas allows us to handle diverse scales with ease — whether we are detailing a single custom light fixture or master-planning a multi-floor corporate headquarters. We see every project as a unique puzzle that demands a fresh perspective.',
    'What truly sets our team apart is tenacity. Design can be a complex journey of permits, structural constraints, and material lead times. Our designers are known for their diligence and "never-say-die" attitude. We advocate for the integrity of the design at every stage, troubleshooting obstacles with a smile and a solution.',
]

const Team = () => {
    const theme = useTheme()

    const heroRef = useRef(null)
    const heroImgRef = useRef(null)
    const quoteRef = useRef(null)
    const dividerRef = useRef(null)
    const dirHeadRef = useRef(null)
    const dirCardsRef = useRef([])
    const teamHeadRef = useRef(null)
    const teamParaRefs = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax hero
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

            // Quote entrance
            gsap.fromTo(quoteRef.current,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.3 }
            )

            // Divider line expand
            gsap.fromTo(dividerRef.current,
                { scaleX: 0 },
                {
                    scaleX: 1, duration: 1, ease: 'power2.out',
                    scrollTrigger: { trigger: dividerRef.current, start: 'top 85%' },
                }
            )

            // Directors heading
            gsap.fromTo(dirHeadRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
                    scrollTrigger: { trigger: dirHeadRef.current, start: 'top 85%' },
                }
            )

            // Director cards
            dirCardsRef.current.forEach((el, i) => {
                gsap.fromTo(el,
                    { opacity: 0, y: 60 },
                    {
                        opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', delay: i * 0.15,
                        scrollTrigger: { trigger: el, start: 'top 88%' },
                    }
                )
            })

            // Team section heading
            gsap.fromTo(teamHeadRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
                    scrollTrigger: { trigger: teamHeadRef.current, start: 'top 85%' },
                }
            )

            // Team paragraphs
            teamParaRefs.current.forEach((el) => {
                gsap.fromTo(el,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
                        scrollTrigger: { trigger: el, start: 'top 88%' },
                    }
                )
            })
        })

        return () => ctx.revert()
    }, [])

    const s = {
        page: { backgroundColor: theme.background, color: theme.primaryText, minHeight: 'calc(100vh - 64px)', overflowX: 'hidden' },

        // Hero
        hero: { position: 'relative', width: '100%', height: '80vh', overflow: 'hidden' },
        heroImg: { width: '100%', height: '120%', objectFit: 'cover', objectPosition: 'center top', display: 'block', willChange: 'transform' },
        overlay: { position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.72) 100%)' },
        quoteWrap: { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 8%', textAlign: 'center' },
        quote: { color: '#fff', fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.2, letterSpacing: '0.03em', textTransform: 'uppercase', textShadow: '0 4px 24px rgba(0,0,0,0.7)', margin: 0, fontStyle: 'italic' },

        // Divider
        divider: { width: '60px', height: '3px', backgroundColor: theme.orangeBg, margin: '0 auto', transformOrigin: 'left center' },

        // Section heading
        secHead: { textAlign: 'center', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: theme.orangeText, marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center' },
        headLine: { flex: 1, maxWidth: '80px', height: '1px', backgroundColor: `${theme.orangeBg}66` },

        // Directors
        directorsWrap: { maxWidth: '1100px', margin: '0 auto', padding: '80px 2rem 60px' },
        dirGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '2rem' },
        dirCard: {
            border: `1px solid ${theme.orangeBg}33`,
            borderRadius: '12px',
            padding: '2.5rem',
            backgroundColor: `${theme.orangeBg}08`,
            transition: 'border-color 0.3s, transform 0.3s, box-shadow 0.3s',
            cursor: 'default',
        },
        dirCardHover: { borderColor: `${theme.orangeBg}88`, transform: 'translateY(-6px)', boxShadow: `0 16px 48px rgba(0,0,0,0.4)` },
        dirAvatar: { width: '64px', height: '64px', borderRadius: '50%', backgroundColor: theme.orangeBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginBottom: '1.25rem', flexShrink: 0 },
        dirName: { fontSize: 'clamp(1.3rem, 2vw, 1.6rem)', fontWeight: 800, color: theme.primaryText, marginBottom: '0.15rem' },
        dirTitle: { fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: theme.orangeText, marginBottom: '0.6rem' },
        dirTag: { display: 'inline-block', fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '20px', border: `1px solid ${theme.orangeBg}66`, color: theme.orangeText, marginBottom: '1.25rem' },
        dirBio: { fontSize: 'clamp(0.95rem, 1.4vw, 1.05rem)', lineHeight: 1.85, opacity: 0.88 },
        dirBioPara: { marginBottom: '0.85rem' },

        // Team section
        teamWrap: { maxWidth: '900px', margin: '0 auto', padding: '20px 2rem 100px' },
        teamPara: { fontSize: 'clamp(1rem, 1.5vw, 1.13rem)', lineHeight: 1.95, opacity: 0.88, marginBottom: '2rem' },
    }

    return (
        <div style={s.page}>

            {/* ── Hero ──────────────────────────────── */}
            <div ref={heroRef} style={s.hero}>
                <img ref={heroImgRef} src={teamHero} alt="MS Atelier Team" style={s.heroImg} />
                <div style={s.overlay} />
                <div style={s.quoteWrap}>
                    <h1 ref={quoteRef} style={s.quote}>
                        "Design is not just what it looks like.<br />Design is how it works."
                    </h1>
                </div>
            </div>

            {/* ── Directors ─────────────────────────── */}
            <div style={s.directorsWrap}>
                <div ref={dirHeadRef} style={s.secHead}>
                    <span style={s.headLine} />
                    Directors
                    <span style={s.headLine} />
                </div>

                <div ref={dividerRef} style={{ ...s.divider, marginBottom: '3rem' }} />

                <div style={s.dirGrid}>
                    {directors.map(({ name, title, tag, bio, initial }, i) => (
                        <div
                            key={name}
                            ref={el => (dirCardsRef.current[i] = el)}
                            style={s.dirCard}
                            onMouseEnter={e => {
                                e.currentTarget.style.borderColor = `${theme.orangeBg}88`
                                e.currentTarget.style.transform = 'translateY(-6px)'
                                e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.4)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.borderColor = `${theme.orangeBg}33`
                                e.currentTarget.style.transform = 'translateY(0)'
                                e.currentTarget.style.boxShadow = 'none'
                            }}
                        >
                            <div style={s.dirAvatar}>{initial}</div>
                            <div style={s.dirName}>{name}</div>
                            <div style={s.dirTitle}>{title}</div>
                            <span style={s.dirTag}>{tag}</span>
                            <div style={s.dirBio}>
                                {bio.map((p, j) => (
                                    <p key={j} style={s.dirBioPara}>{p}</p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Our Team ──────────────────────────── */}
            <div style={s.teamWrap}>
                <div ref={teamHeadRef} style={s.secHead}>
                    <span style={s.headLine} />
                    Our Team
                    <span style={s.headLine} />
                </div>

                {teamParas.map((p, i) => (
                    <p
                        key={i}
                        ref={el => (teamParaRefs.current[i] = el)}
                        style={s.teamPara}
                    >
                        {p}
                    </p>
                ))}
            </div>
        </div>
    )
}

export default Team
