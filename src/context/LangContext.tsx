import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'es' | 'en';

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  tr: (es: string, en: string) => string;
}

const LangContext = createContext<LangContextType | null>(null);

export function SpainFlag({ width = 20, height = 14 }: { width?: number; height?: number }) {
  return (
    <svg
      viewBox="0 0 24 16"
      width={width}
      height={height}
      className="rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.12)]"
      aria-hidden
    >
      <rect width="24" height="16" fill="#AA151B" />
      <rect y="4" width="24" height="8" fill="#F1BF00" />
    </svg>
  );
}

export function UsaFlag({ width = 20, height = 14 }: { width?: number; height?: number }) {
  return (
    <svg
      viewBox="0 0 24 16"
      width={width}
      height={height}
      className="rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.12)]"
      aria-hidden
    >
      <rect width="24" height="16" fill="#FFFFFF" />
      <rect y="0" width="24" height="2.2" fill="#B22234" />
      <rect y="4.5" width="24" height="2.2" fill="#B22234" />
      <rect y="9" width="24" height="2.2" fill="#B22234" />
      <rect y="13.5" width="24" height="2.5" fill="#B22234" />
      <rect width="10.5" height="9" fill="#3C3B6E" />
      <circle cx="2.6" cy="2.3" r="0.65" fill="#FFFFFF" />
      <circle cx="5.2" cy="2.3" r="0.65" fill="#FFFFFF" />
      <circle cx="7.8" cy="2.3" r="0.65" fill="#FFFFFF" />
      <circle cx="3.9" cy="4.5" r="0.65" fill="#FFFFFF" />
      <circle cx="6.5" cy="4.5" r="0.65" fill="#FFFFFF" />
      <circle cx="2.6" cy="6.7" r="0.65" fill="#FFFFFF" />
      <circle cx="5.2" cy="6.7" r="0.65" fill="#FFFFFF" />
      <circle cx="7.8" cy="6.7" r="0.65" fill="#FFFFFF" />
    </svg>
  );
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('kallpa_lang_v1');
      return saved === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kallpa_lang_v1', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'));
  const tr = (es: string, en: string) => (lang === 'en' ? en : es);

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, tr }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
