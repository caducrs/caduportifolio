import React, { createContext, useContext, useState } from 'react';
import { Lang, content } from './content';

type Content = (typeof content)[Lang];

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Content;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('pt');
  return (
    <LangContext.Provider value={{ lang, setLang, t: content[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
