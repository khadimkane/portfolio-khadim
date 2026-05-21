"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { fr } from "@/app/translations/fr";
import { en } from "@/app/translations/en";

type Language = "fr" | "en";
type Dictionary = typeof fr;

interface LanguageContextProps {
  language: Language;
  t: Dictionary;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("fr");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedLang = localStorage.getItem("language") as Language;
    if (storedLang && (storedLang === "fr" || storedLang === "en")) {
      setLanguageState(storedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === "fr" ? "en" : "fr");
  };

  const t = language === "fr" ? fr : en;

  // Prevent hydration mismatch by rendering nothing until mounted
  // but we STILL need to provide the Context so children don't crash
  const providerValue = { language, t, toggleLanguage, setLanguage };
  
  if (!mounted) {
    return (
      <LanguageContext.Provider value={providerValue}>
        <div className="hidden" style={{visibility: "hidden"}}>{children}</div>
      </LanguageContext.Provider>
    );
  }

  return (
    <LanguageContext.Provider value={providerValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
