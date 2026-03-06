import React from 'react'
import { useTheme } from '../context/ThemeContext'

const SectionPage = ({ id, title }) => {
    const theme = useTheme()
    return (
        <section
            id={id}
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: theme.background,
                color: theme.primaryText,
                fontSize: '2.5rem',
                fontWeight: '700',
                letterSpacing: '0.05em',
            }}
        >
            <span style={{ color: theme.orangeText }}>{title}</span>
        </section>
    )
}

export default SectionPage
