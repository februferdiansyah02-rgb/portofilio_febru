import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/useLanguage";

const navItems = [
  { id: "home" },
  { id: "about" },
  { id: "project" },
  { id: "skills" },
];

const languages = ["en", "id"];

const Sidebar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const checkSection = () => {
      // Titik batas di tengah-atas layar (35% dari atas)
      const triggerY = window.innerHeight * 0.35;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY && rect.bottom > triggerY) {
            setActiveSection((prev) => (prev !== item.id ? item.id : prev));
            break;
          }
        }
      }
    };

    const timer = setInterval(checkSection, 100);
    window.addEventListener("scroll", checkSection, true);
    checkSection();

    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", checkSection, true);
    };
  }, []);

  // Section dengan background putih/terang (About & Skills)
  const isLightBg = activeSection === "about" || activeSection === "skills";

  return (
    <nav className="fixed bottom-3 left-1/2 z-50 w-[94%] max-w-lg -translate-x-1/2 md:bottom-auto md:top-5 md:w-[85%]">
      <div
        className={`flex items-center justify-around rounded-2xl px-2 py-3 backdrop-blur-md shadow-lg transition-all duration-500 sm:px-3 md:rounded-full md:px-5 md:py-3 ${
          isLightBg ? "bg-[#666666]/95 shadow-md" : "bg-white/45"
        }`}
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveSection(item.id)}
              className={`relative text-[11px] font-bold transition-all duration-300 sm:text-sm md:text-base ${
                isLightBg
                  ? isActive
                    ? "text-white"
                    : "text-black hover:text-white"
                  : isActive
                    ? "text-black"
                    : "text-white hover:text-black"
              }`}
            >
              {t.nav[item.id]}
              <span
                className={`absolute -bottom-1 left-1/2 h-1 -translate-x-1/2 rounded-full transition-all duration-300 ${
                  isActive ? "w-4" : "w-0"
                } ${isLightBg ? "bg-white" : "bg-black"}`}
              />
            </a>
          );
        })}

        <span
          className={`mx-1 h-5 w-px shrink-0 ${
            isLightBg ? "bg-white/30" : "bg-black/20"
          }`}
        />

        <div
          className={`flex shrink-0 items-center gap-0.5 rounded-full p-0.5 transition-colors duration-300 ${
            isLightBg ? "bg-white/15" : "bg-black/10"
          }`}
        >
          {languages.map((lang) => {
            const isSelected = language === lang;

            return (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                aria-label={`Switch to ${lang === "en" ? "English" : "Bahasa Indonesia"}`}
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase transition-all duration-300 sm:px-2 ${
                  isSelected
                    ? isLightBg
                      ? "bg-white text-[#1a1a1a]"
                      : "bg-black text-white"
                    : isLightBg
                      ? "text-white/70 hover:text-white"
                      : "text-black/60 hover:text-black"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
