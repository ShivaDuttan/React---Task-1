import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations, type LangCode } from '../data/translations';

export type ThemeMode = 'light' | 'dark';
export type DirMode = 'ltr' | 'rtl';

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  dir: DirMode;
  setDir: (mode: DirMode) => void;
  lang: LangCode;
  setLang: (code: LangCode) => void;
  t: (key: string) => string;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  customizerOpen: boolean;
  setCustomizerOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('silk-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [dir, setDirState] = useState<DirMode>(() => {
    const saved = localStorage.getItem('silk-dir');
    return saved === 'rtl' ? 'rtl' : 'ltr';
  });
  const [lang, setLangState] = useState<LangCode>(() => {
    const saved = localStorage.getItem('silk-lang');
    return saved === 'fr' || saved === 'ar' ? saved : 'en';
  });

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    localStorage.setItem('silk-theme', mode);
  };

  const setDir = (mode: DirMode) => {
    setDirState(mode);
    localStorage.setItem('silk-dir', mode);
  };

  const setLang = (code: LangCode) => {
    setLangState(code);
    localStorage.setItem('silk-lang', code);
    if (code === 'ar') {
      setDir('rtl');
    } else if (dir === 'rtl') {
      setDir('ltr');
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-bs-theme', theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('dir', dir);
    root.setAttribute('lang', lang);
  }, [dir, lang]);

  const t = (key: string) => {
    return translations[lang]?.[key] ?? key;
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        dir,
        setDir,
        lang,
        setLang,
        t,
        sidebarCollapsed,
        setSidebarCollapsed,
        mobileSidebarOpen,
        setMobileSidebarOpen,
        customizerOpen,
        setCustomizerOpen,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
