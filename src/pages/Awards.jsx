import React from 'react'
import { useTheme } from '../context/ThemeContext'

const Awards = () => {
    const theme = useTheme()
    return (
        <main style={{ minHeight: 'calc(100vh - 64px)', backgroundColor: theme.background, color: theme.primaryText, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 700 }}>
            <span style={{ color: theme.orangeText }}>Awards</span>
        </main>
    )
}

export default Awards
