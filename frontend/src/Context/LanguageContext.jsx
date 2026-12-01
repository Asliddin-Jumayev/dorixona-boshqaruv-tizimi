import React, { createContext, useContext, useState, useCallback } from "react";
import translations from "../i18n/translations";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(
    () => localStorage.getItem("pharmacy_lang") || "uz"
  );

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
    localStorage.setItem("pharmacy_lang", lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "uz" ? "en" : "uz");
  }, [language, setLanguage]);

  const t = useCallback(
    (key) => {
      const parts = key.split(".");
      let cur = translations[language] || translations.en;
      for (const p of parts) {
        if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
          cur = cur[p];
        } else {
          return key;
        }
      }
      return cur;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
