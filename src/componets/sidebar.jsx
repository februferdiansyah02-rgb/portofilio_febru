import React, { useEffect, useState } from "react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "project", label: "Project" },
  { id: "skills", label: "Skills" },
];

const Sidebar = () => {
  const [activeSection, setActiveSection] = useState("home");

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
    <nav className="fixed top-3 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 md:top-5 md:w-[85%]">
      <div
        className={`flex items-center justify-around rounded-full px-3 py-2.5 backdrop-blur-md transition-all duration-500 sm:px-4 md:px-5 md:py-3 ${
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
              {item.label}
              <span
                className={`absolute -bottom-1 left-1/2 h-1 -translate-x-1/2 rounded-full transition-all duration-300 ${
                  isActive ? "w-4" : "w-0"
                } ${isLightBg ? "bg-white" : "bg-black"}`}
              />
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default Sidebar;