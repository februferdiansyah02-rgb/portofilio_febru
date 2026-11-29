import React, { useState, useEffect, useRef } from "react";

const techCategories = [
  {
    id: "languages",
    label: "Languages",
    count: 10,
    items: [
      {
        name: "JavaScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      },
      {
        name: "Python",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        name: "PHP",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
      },
      {
        name: "C++",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
      },
      {
        name: "Java",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      },
      {
        name: "HTML5",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      },
      {
        name: "MySQL / SQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      },
      {
        name: "Bash",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    count: 7,
    items: [
      {
        name: "React",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "Tailwind CSS",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "Vite",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
      },
      {
        name: "Next.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Bootstrap",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
      },
      {
        name: "Redux",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg",
      },
      {
        name: "Figma",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & DB",
    count: 8,
    items: [
      {
        name: "Node.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
      },
      {
        name: "Laravel",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
      },
      {
        name: "PostgreSQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MySQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      },
      {
        name: "MongoDB",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Supabase",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
      },
      {
        name: "SQLite",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools & Cloud",
    count: 8,
    items: [
      {
        name: "Git",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
      {
        name: "Linux",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
      },
      {
        name: "Docker",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      },
      {
        name: "VS Code",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
      },
      {
        name: "Postman",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
      },
      {
        name: "Netlify",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg",
      },
      {
        name: "Arduino",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg",
      },
    ],
  },
];

// Logo dekorasi lingkaran dalam
const innerOrbitDecor = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
];

const TechnicalOrbit = () => {
  const [activeTab, setActiveTab] = useState("languages");
  const [angleOffset, setAngleOffset] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);
  const animationRef = useRef(null);

  const currentCategory =
    techCategories.find((cat) => cat.id === activeTab) || techCategories[0];

  // Animasi putaran otomatis
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (time) => {
      const delta = time - lastTime;
      lastTime = time;

      if (!isHovered && !isDragging) {
        setAngleOffset((prev) => (prev + delta * 0.00035) % (Math.PI * 2));
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [isHovered, isDragging]);

  // Handler putar manual (Mouse & Touch)
  const handlePointerDown = (e) => {
    setIsDragging(true);
    dragStartX.current = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    dragStartAngle.current = angleOffset;
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const deltaX = currentX - dragStartX.current;
    setAngleOffset(dragStartAngle.current + deltaX * 0.006);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Parameter Elips 3D
  const outerRx = 410;
  const outerRy = 135;
  const innerRx = 265;
  const innerRy = 88;

  return (
    <section
      id="skills"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-white px-6 py-12 text-[#1a1a1a] select-none md:px-16"
    >
      {/* ================= TOP FILTER TABS ================= */}
      <div>
        <div className="flex flex-wrap items-center gap-3 border-b border-black/15 pb-8">
          {techCategories.map((cat) => {
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative flex items-start gap-1 rounded-full border px-5 py-2.5 font-mono text-xs transition-all duration-300 md:text-sm ${
                  isSelected
                    ? "border-[#1a1a1a] bg-[#1a1a1a] text-white shadow-md"
                    : "border-black/20 bg-transparent text-[#1a1a1a] hover:border-black/60"
                }`}
              >
                <span>{cat.label}</span>
                <sup className="text-[9px] opacity-60">{cat.items.length}</sup>
              </button>
            );
          })}
        </div>

        {/* ================= SECTION TITLE ================= */}
        <div className="mt-8">
          <p className="font-mono text-[10px] tracking-[0.2em] text-black/50 uppercase">
            ORBITAL SYSTEM
          </p>
          <h2 className="mt-1 font-sans text-3xl font-bold tracking-tight text-[#1a1a1a] md:text-4xl">
            {currentCategory.label}
          </h2>
          <p className="mt-1 font-mono text-xs text-black/50">
            Hover to pause • Drag to rotate
          </p>
        </div>
      </div>

      {/* ================= ORBITAL SYSTEM AREA ================= */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          handlePointerUp();
        }}
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
        className={`relative mx-auto my-auto flex h-[430px] w-full max-w-[1000px] items-center justify-center ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* GARIS LINTASAN ORBIT */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="-500 -220 1000 440"
        >
          <ellipse
            cx="0"
            cy="0"
            rx={outerRx}
            ry={outerRy}
            fill="none"
            stroke="rgba(0,0,0,0.18)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
          <ellipse
            cx="0"
            cy="0"
            rx={335}
            ry={110}
            fill="none"
            stroke="rgba(0,0,0,0.12)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <ellipse
            cx="0"
            cy="0"
            rx={innerRx}
            ry={innerRy}
            fill="none"
            stroke="rgba(0,0,0,0.1)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </svg>

        {/* BOLA INTI TENGAH (THE CORE) */}
        <div
          style={{ zIndex: 20 }}
          className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full bg-gradient-to-b from-[#3d3d3d] via-[#1c1c1c] to-black text-center text-white shadow-[0_25px_50px_rgba(0,0,0,0.45)] md:h-52 md:w-52"
        >
          <span className="font-mono text-[9px] tracking-[0.2em] text-white/50 uppercase">
            THE CORE
          </span>
          <h3 className="mt-1 font-sans text-2xl leading-none font-black tracking-tight md:text-3xl">
            FULL <br /> STACK
          </h3>
          <span className="mt-2 font-mono text-[9px] tracking-[0.15em] text-white/40 uppercase">
            DEVELOPER
          </span>
        </div>

        {/* ORBIT DALAM (Bola Putih Dekoratif dengan Logo) */}
        {innerOrbitDecor.map((logoUrl, idx) => {
          const total = innerOrbitDecor.length;
          const theta = (idx / total) * Math.PI * 2 - angleOffset * 0.8;
          const x = Math.cos(theta) * innerRx;
          const y = Math.sin(theta) * innerRy;

          const depth = (Math.sin(theta) + 1) / 2;
          const scale = 0.65 + depth * 0.35;
          const zIndex = Math.sin(theta) >= 0 ? 25 : 10;

          return (
            <div
              key={`inner-${idx}`}
              style={{
                transform: `translate(${x}px, ${y}px) scale(${scale})`,
                zIndex,
                opacity: 0.45 + depth * 0.45,
              }}
              className="pointer-events-none absolute flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-white to-[#dcdcdc] p-2 shadow-md"
            >
              <img
                src={logoUrl}
                alt=""
                draggable="false"
                className="h-full w-full object-contain opacity-75 grayscale"
              />
            </div>
          );
        })}

        {/* ORBIT UTAMA (Bola Hitam 3D dengan Logo Asli) */}
        {currentCategory.items.map((tech, idx) => {
          const total = currentCategory.items.length;
          const theta = (idx / total) * Math.PI * 2 + angleOffset;
          const x = Math.cos(theta) * outerRx;
          const y = Math.sin(theta) * outerRy;

          const depth = (Math.sin(theta) + 1) / 2;
          const scale = 0.72 + depth * 0.38;
          const zIndex = Math.sin(theta) >= 0 ? 30 : 5;

          return (
            <div
              key={`${currentCategory.id}-${tech.name}`}
              title={tech.name}
              style={{
                transform: `translate(${x}px, ${y}px) scale(${scale})`,
                zIndex,
              }}
              className="group absolute flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#3a3a3a] via-[#181818] to-black shadow-[0_12px_24px_rgba(0,0,0,0.35)] transition-shadow duration-300 hover:ring-2 hover:ring-black/40 md:h-14 md:w-14"
            >
              {/* Wadah putih kecil di tengah bola hitam agar logo Express/Next/GitHub tetap terlihat jelas */}
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white p-1 shadow-inner md:h-8 md:w-8">
                <img
                  src={tech.logo}
                  alt={tech.name}
                  draggable="false"
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Tooltip nama teknologi saat di-hover */}
              <span className="pointer-events-none absolute -top-8 rounded bg-black px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-white opacity-0 shadow transition-opacity duration-200 group-hover:opacity-100">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TechnicalOrbit;