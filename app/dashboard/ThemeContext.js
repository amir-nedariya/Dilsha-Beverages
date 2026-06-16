"use client";
import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const themes = {
  singleColor: [
    // { id: 'aubergine', name: 'Aubergine', color: '#58215c', bg: '#fdf6fe', border: '#a35cf4' },
    // { id: 'clementine', name: 'Clementine', color: '#e84c1a', bg: '#fff6f3', border: '#ffb399' },
    // { id: 'banana', name: 'Banana', color: '#d99d08', bg: '#fffdf5', border: '#ffe082' },
    // { id: 'jade', name: 'Jade', color: '#1e7b2f', bg: '#f4fbf5', border: '#81c784' },
    // { id: 'lagoon', name: 'Lagoon', color: '#0070ba', bg: '#f0f9ff', border: '#64b5f6' },
    // { id: 'barbra', name: 'Barbra', color: '#e61e86', bg: '#fff0f7', border: '#f06292' },
    // { id: 'gray', name: 'Gray', color: '#5b6a72', bg: '#f8fafc', border: '#b0bec5' },
    // { id: 'moodIndigo', name: 'Mood Indigo', color: '#2b3b8c', bg: '#f1f5ff', border: '#7986cb' }

    { id: 'royalPurple', name: 'Royal Purple', color: '#6D28D9', bg: '#F5F3FF', border: '#A78BFA' },
    { id: 'sunsetOrange', name: 'Sunset Orange', color: '#EA580C', bg: '#FFF7ED', border: '#FDBA74' },
    { id: 'goldenGlow', name: 'Golden Glow', color: '#CA8A04', bg: '#FEFCE8', border: '#FDE047' },
    { id: 'forestGreen', name: 'Forest Green', color: '#15803D', bg: '#F0FDF4', border: '#86EFAC' },
    { id: 'oceanBlue', name: 'Ocean Blue', color: '#0369A1', bg: '#F0F9FF', border: '#7DD3FC' },
    { id: 'rosePink', name: 'Rose Pink', color: '#DB2777', bg: '#FDF2F8', border: '#F9A8D4' },
    { id: 'slateGray', name: 'Slate Gray', color: '#475569', bg: '#F8FAFC', border: '#CBD5E1' },
    { id: 'midnightIndigo', name: 'Midnight Indigo', color: '#312E81', bg: '#EEF2FF', border: '#818CF8' },
  ],
  // visionAssistive: [
  //   { id: 'tritanopia', name: 'Tritanopia', color: '#1a1f33', bg: '#f4f5f7', border: '#5c6bc0' },
  //   { id: 'oceanBreeze', name: 'Ocean Breeze', color: '#007b8a', bg: '#f0fbfc', border: '#4dd0e1' }
  // ]
  visionAssistive: [
    { id: 'tritanopia', name: 'Vision Dark', color: '#1a1f33', bg: '#f4f5f7', border: '#5c6bc0' },
    { id: 'oceanBreeze', name: 'Clear Ocean', color: '#007b8a', bg: '#f0fbfc', border: '#4dd0e1' }
  ]
};

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(themes.singleColor[7]); // Mood Indigo default

  useEffect(() => {
    const saved = localStorage.getItem('app_theme');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTimeout(() => setThemeState(parsed), 0);
      } catch (e) { }
    }
  }, []);

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
    localStorage.setItem('app_theme', JSON.stringify(newTheme));
  };

  useEffect(() => {
    document.documentElement.style.setProperty('--primary', theme.color);
    document.documentElement.style.setProperty('--primary-bg', theme.bg);
    document.documentElement.style.setProperty('--primary-border', theme.border);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
