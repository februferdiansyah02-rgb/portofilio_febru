import React, { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Hydration Tracker",
    image: "/image/hyrdro_trekker.png",
    color: "#323131",
    link: "https://hyrdretiontreker.netlify.app/",
  },
  {
    id: 2,
    title: "Sahabat Sehat",
    image: "/images/sahabat-sehat.png",
    color: "#363535",
    link: "#",
  },
  {
    id: 3,
    title: "Kebun Target",
    image: "/images/kebun-target.png",
    color: "#414141",
    link: "#",
  },
  {
    id: 4,
    title: "KOPI.ONE",
    image: "/images/kopi-one.png",
    color: "#212020",
    link: "#",
  },
  {
    id: 5,
    title: "Spotify Dashboard",
    image: "/images/spotify.png",
    color: "#292929",
    link: "#",
  },
];

const Project = () => {
  const [activeIndex, setActiveIndex] = useState(2);

  const getOffset = (index) => {
    const total = projects.length;

    let offset = (index - activeIndex + total) % total;

    if (offset > Math.floor(total / 2)) {
      offset -= total;
    }

    return offset;
  };

  return (
    <section
      id="project"
      className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-gradient-to-b from-[#777777] via-[#555555] to-black pt-12"
    >
      {/* ================= BACKGROUND TEXT ================= */}

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <h1 className="select-none font-bbh text-[45vw] leading-none text-white/10 opacity-90 md:text-[25vw]">
          FEB <br /> DEV
        </h1>
      </div>

      {/* ================= NAVBAR ================= */}

      {/* ================= PROJECT CARDS ================= */}

      <div className="relative mt-30 flex h-[360px] w-full max-w-[950px] items-center justify-center">
        {projects.map((project, index) => {
          const offset = getOffset(index);
          const isActive = offset === 0;

          const handleCardClick = () => {
            if (isActive) {
              if (project.link && project.link !== "#") {
                window.open(project.link, "_blank", "noopener,noreferrer");
              }
            } else {
              setActiveIndex(index);
            }
          };

          return (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={
                isActive ? `Buka ${project.title}` : `Pilih ${project.title}`
              }
              onClick={handleCardClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCardClick();
                }
              }}
              className={`
                absolute
                h-[400px]
                w-[500px]
                cursor-pointer
                overflow-hidden
                rounded-[18px]
                transition-all
                duration-700
                ease-[cubic-bezier(0.22,1,0.36,1)]
                ${isActive ? "shadow-2xl hover:brightness-105" : "hover:brightness-110"}
              `}
              style={{
                transform: `
                  translateX(${offset * 145}px)
                  scale(${1 - Math.abs(offset) * 0.015})
                `,
                zIndex: 10 - Math.abs(offset) * 2,
                backgroundColor: project.color,
              }}
            >
              {/* ================= CARD CONTENT ================= */}

              <div className="flex h-full w-full flex-col items-center justify-between p-1.5 transition-all duration-500">
                {/* PROJECT IMAGE */}

                <div className="h-[245px] w-full overflow-hidden rounded-[13px] bg-white/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* PROJECT TITLE */}

                <div className="flex flex-1 items-center justify-center px-3 text-center text-white">
                  <h2 className="font-anton text-2xl tracking-wide">
                    {project.title}
                  </h2>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= CARD INDICATOR ================= */}

      <div className="relative z-20 mt-4 flex items-center gap-3">
        {projects.map((project, index) => (
          <button
            key={project.id}
            onClick={() => setActiveIndex(index)}
            aria-label={`Pilih project ${project.title}`}
            className={`
              h-2 rounded-full transition-all duration-500
              ${
                activeIndex === index
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40 hover:bg-white"
              }
            `}
          />
        ))}
      </div>
    </section>
  );
};

export default Project;