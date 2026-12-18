import React, { createContext, useContext, useState } from 'react';

export type LanguageCode = 'en' | 'zh';

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: (enText: string, zhText: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('cb_lang');
    return saved === 'zh' ? 'zh' : 'en';
  });

  const setLang = (next: LanguageCode) => {
    setLangState(next);
    localStorage.setItem('cb_lang', next);
  };

  const t = (enText: string, zhText: string) => (lang === 'zh' ? zhText : enText);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
