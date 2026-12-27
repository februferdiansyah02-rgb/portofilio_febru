import React, { useEffect, useState } from 'react';
import { getProjects } from '../componets/ProjectData';
import { ProjectProcessModal } from '../componets/ProjectProsesModal';
import { useLanguage } from '../context/useLanguage';
import Reveal from '../componets/Reveal';

export const Project = () => {
  const { language, t } = useLanguage();
  const projectsData = getProjects(language);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragStartX, setDragStartX] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projectsData.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + projectsData.length) % projectsData.length);
  };

  const handlePointerDown = (e) => {
    setDragStartX(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (dragStartX === null) return;
    const diff = e.clientX - dragStartX;
    if (diff < -40) {
      handleNext();
    } else if (diff > 40) {
      handlePrev();
    }
    setDragStartX(null);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0d0d0d] text-white flex flex-col items-center justify-center py-14 px-4 overflow-hidden select-none sm:py-16">
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center leading-[0.82] font-bbh tracking-tighter text-white/[0.04] z-0">
        <span className="text-[28vw]">FEB</span>
        <span className="text-[28vw]">DEV</span>
      </div>

      <Reveal
        direction="right"
        className="relative z-10 w-full max-w-4xl h-[380px] sm:h-[470px] flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ perspective: isMobile ? '1000px' : '1400px' }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {projectsData.map((project, index) => {
          const total = projectsData.length;
          let offset = index - activeIndex;
          if (offset > Math.floor(total / 2)) offset -= total;
          if (offset < -Math.floor(total / 2)) offset += total;

          const isActive = offset === 0;
          const absOffset = Math.abs(offset);

          const spacing = isMobile ? 120 : 240;
          const translateX = offset * spacing;
          const translateZ = isActive ? (isMobile ? 70 : 110) : -absOffset * (isMobile ? 90 : 140);
          const rotateY = offset * (isMobile ? -18 : -24);
          const scale = isActive ? 1 : Math.max(isMobile ? 0.7 : 0.75, 1 - absOffset * (isMobile ? 0.14 : 0.12));
          const opacity = absOffset > (isMobile ? 1 : 2) ? 0 : isActive ? 1 : (isMobile ? 0.5 : 0.65);
          const zIndex = 30 - absOffset * 10;

          const dynamicShadow = isActive
            ? '0 35px 70px -15px rgba(0, 0, 0, 0.95), 0 0 35px -5px rgba(255, 255, 255, 0.08)'
            : `${offset * -18}px 25px 45px -12px rgba(0, 0, 0, 0.9)`;

          return (
            <div
              key={project.id}
              onClick={() => setActiveIndex(index)}
              style={{
                transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
                boxShadow: dynamicShadow,
                transformStyle: 'preserve-3d',
              }}
              className={`absolute w-[270px] sm:w-[400px] h-[335px] sm:h-[400px] rounded-2xl p-3 sm:p-4 flex flex-col justify-between transition-all duration-500 ease-out cursor-pointer backdrop-blur-xl border ${
                isActive
                  ? 'bg-[#171717]/95 border-white/25'
                  : 'bg-[#121212]/80 border-white/10 hover:border-white/20'
              }`}
            >
              <div
                className={`absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-500 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background:
                    'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.08), transparent 70%)',
                }}
              />

              <div style={{ transform: 'translateZ(25px)' }}>
                <div className="relative w-full h-36 sm:h-48 rounded-xl overflow-hidden mb-2.5 sm:mb-3.5 border border-white/10 bg-neutral-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    draggable="false"
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      isActive ? 'scale-105' : 'scale-100 grayscale-[40%]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent opacity-70" />
                  <span className="absolute top-2.5 left-2.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/70 text-neutral-200 backdrop-blur-md border border-white/15">
                    {project.category}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-1 px-1">
                  <h3 className="text-sm sm:text-lg font-bold text-white">
                    {project.title}
                  </h3>
                  <span className="text-[10px] sm:text-xs font-mono text-neutral-500">
                    0{project.id}
                  </span>
                </div>

                <p className="text-[11px] sm:text-xs text-neutral-400 leading-relaxed px-1 line-clamp-2 sm:line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div style={{ transform: 'translateZ(20px)' }} className="px-1">
                <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-2.5 sm:mb-3.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-neutral-300 border border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isActive) {
                      setActiveIndex(index);
                    } else {
                      setSelectedProject(project);
                    }
                  }}
                  className={`w-full py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-semibold tracking-wide flex items-center justify-center gap-2 transition-all ${
                    isActive
                      ? 'bg-white text-black hover:bg-neutral-200 shadow-lg shadow-black/50'
                      : 'bg-white/5 text-neutral-400 hover:bg-white/10'
                  }`}
                >
                  {isActive ? t.project.view : t.project.focus}
                </button>
              </div>
            </div>
          );
        })}
      </Reveal>

      <Reveal delay={180} className="relative z-10 flex items-center gap-4 mt-6">
        <button
          onClick={handlePrev}
          className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-neutral-300 transition"
        >
          {t.project.prev}
        </button>
        <div className="flex gap-2">
          {projectsData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx ? 'w-6 bg-white' : 'w-2 bg-neutral-600'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
        <button
          onClick={handleNext}
          className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-neutral-300 transition"
        >
          {t.project.next}
        </button>
      </Reveal>

      <ProjectProcessModal
        project={selectedProject}
        allProjects={projectsData}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => {
          setSelectedProject(proj);
          const idx = projectsData.findIndex((p) => p.id === proj.id);
          if (idx !== -1) setActiveIndex(idx);
        }}
      />
    </div>
  );
};

export default Project;