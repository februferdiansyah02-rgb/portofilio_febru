import React, { useEffect, useState } from "react";
import { translations } from "../i18n/translations";
import { LanguageContext } from "./useLanguage";

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    if (typeof window === "undefined") return "en";
    return window.localStorage.getItem("lang") || "en";
  });

  useEffect(() => {
    window.localStorage.setItem("lang", language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () =>
    setLanguage((prev) => (prev === "en" ? "id" : "en"));

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
