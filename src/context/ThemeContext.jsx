import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const colors = {
  primaryText: '#FFFFFF',
  orangeText: '#DC8F34',
  orangeBg: '#DC8F34',
  background: '#1F1F1F',
};

export function ThemeProvider({ children }) {
  const [theme] = useState(colors);

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
