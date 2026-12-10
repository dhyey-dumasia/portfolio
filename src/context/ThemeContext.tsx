import React, { createContext, useContext, useEffect, useState } from 'react';
import { THEME_PRESETS, ThemeKey, ThemePreset } from '../data/portfolio';

interface ThemeContextValue {
  themeKey: ThemeKey;
  theme: ThemePreset;
  setThemeKey: (key: ThemeKey) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const STORAGE_KEY = 'dhyey-portfolio-theme';

function updateFavicon(accentColor: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
    <rect width="64" height="64" rx="14" fill="#0B0D12"/>
    <rect x="2" y="2" width="60" height="60" rx="12" stroke="${accentColor}" stroke-opacity="0.65" stroke-width="2.5"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="${accentColor}" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="26" letter-spacing="-1">DD</text>
  </svg>`;
  const encoded = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = encoded;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeKey, setThemeKeyState] = useState<ThemeKey>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeKey | null;
      if (saved && saved in THEME_PRESETS) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'cyan';
  });

  const theme = THEME_PRESETS[themeKey];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--accent-rgb', theme.accentRgb);
    root.style.setProperty('--accent-secondary', theme.secondary);
    root.style.setProperty('--accent-secondary-rgb', theme.secondaryRgb);
    root.style.setProperty('--accent-glow', theme.glow);
    updateFavicon(theme.accent);
    try {
      localStorage.setItem(STORAGE_KEY, themeKey);
    } catch {
      // Ignore storage write errors
    }
  }, [themeKey, theme]);

  const setThemeKey = (key: ThemeKey) => {
    setThemeKeyState(key);
  };

  return (
    <ThemeContext.Provider value={{ themeKey, theme, setThemeKey }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
