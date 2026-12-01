import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/useLanguage';

export const ProjectProcessModal = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
}) => {
  const { t } = useLanguage();
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((item) => item.id === project.id);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0d0d0d] text-white selection:bg-white selection:text-black"
    >
      <header className="sticky top-0 z-40 flex items-center justify-between px-6 sm:px-12 py-4 bg-[#0d0d0d]/90 backdrop-blur-md border-b border-white/10 text-[11px] font-mono tracking-widest uppercase">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-neutral-300 hover:text-white transition cursor-pointer"
        >
          <span>←</span>
          <span>{t.modal.back}</span>
        </button>

        <div className="hidden sm:flex items-center gap-3 text-neutral-400">
          <span>0{project.id}</span>
          <span className="text-white font-semibold">{project.title}</span>
        </div>

        <div className="text-neutral-400">
          0{project.id} / 0{allProjects.length}
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 sm:px-12 pt-14 pb-20">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 mb-4">
          {project.category}
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-12">
          {project.title}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-white/15">
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              {project.description}
            </p>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full bg-white text-black text-xs font-semibold tracking-wide hover:bg-neutral-200 transition"
            >
              <span>{t.modal.viewSource}</span>
              <span>↗</span>
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-y-6 gap-x-8 text-sm">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-1">
                {t.modal.client}
              </span>
              <span className="font-medium text-neutral-200">
                {project.client}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-1">
                {t.modal.year}
              </span>
              <span className="font-medium text-neutral-200">
                {project.year}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-1">
                {t.modal.role}
              </span>
              <span className="font-medium text-neutral-200">
                {project.role}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-1">
                {t.modal.duration}
              </span>
              <span className="font-medium text-neutral-200">
                {project.duration}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="w-full h-[260px] sm:h-[440px] rounded-2xl overflow-hidden border border-white/15 bg-neutral-900">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex justify-between items-center mt-3 text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
            <span>{project.fig1Caption}</span>
            <span>{t.modal.scroll}</span>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f4f4] text-[#111111] py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-12 space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="block text-xs font-mono text-neutral-400 mb-1">
                (01)
              </span>
              <h2 className="text-xl font-semibold tracking-tight">{t.modal.overview}</h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-xl sm:text-2xl md:text-3xl font-medium leading-snug tracking-tight text-neutral-900">
                {project.overview}
              </p>
            </div>
          </div>

          {project.secondaryImage && (
            <div>
              <div className="w-full h-[240px] sm:h-[400px] rounded-2xl overflow-hidden bg-neutral-200">
                <img
                  src={project.secondaryImage}
                  alt={project.fig2Caption}
                  className="w-full h-full object-cover grayscale contrast-125"
                />
              </div>
              <p className="mt-3 text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
                {project.fig2Caption}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-black/10">
            <div className="lg:col-span-4">
              <span className="block text-xs font-mono text-neutral-400 mb-1">
                (02)
              </span>
              <h2 className="text-xl font-semibold tracking-tight">{t.modal.brief}</h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-7 rounded-2xl bg-white border border-black/10 shadow-sm">
                <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-neutral-100 text-neutral-600 mb-4">
                  {t.modal.challenge}
                </span>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              <div className="p-7 rounded-2xl bg-[#111111] text-white shadow-sm">
                <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-white/10 text-neutral-300 mb-4">
                  {t.modal.solution}
                </span>
                <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-black/10">
            <div className="lg:col-span-4">
              <span className="block text-xs font-mono text-neutral-400 mb-1">
                (03)
              </span>
              <h2 className="text-xl font-semibold tracking-tight">{t.modal.process}</h2>
            </div>
            <div className="lg:col-span-8 relative">
              <div className="hidden sm:block absolute top-5 left-5 right-5 h-[1px] bg-black/15" />
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 relative">
                {project.process.map((item) => (
                  <div key={item.step}>
                    <div className="w-10 h-10 rounded-full bg-[#f4f4f4] border border-black/25 flex items-center justify-center text-xs font-mono font-semibold mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-base font-bold text-neutral-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-black/10">
            <div className="lg:col-span-4">
              <span className="block text-xs font-mono text-neutral-400 mb-1">
                (04)
              </span>
              <h2 className="text-xl font-semibold tracking-tight">{t.modal.features}</h2>
            </div>
            <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="py-5 flex items-start sm:items-center gap-6 group hover:pl-2 transition-all duration-200"
                >
                  <span className="text-xs font-mono text-neutral-400">
                    0{idx + 1}
                  </span>
                  <p className="text-base sm:text-lg font-medium text-neutral-900">
                    {feat}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0d0d0d] text-white py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <span className="block text-xs font-mono text-neutral-500 mb-1">
              (05)
            </span>
            <h2 className="text-xl font-semibold tracking-tight">{t.modal.impact}</h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {project.impacts.map((metric, idx) => (
              <div key={idx}>
                <div className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-2">
                  {metric.value}
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f4f4] text-[#111111] py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-6 sm:px-12 space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="block text-xs font-mono text-neutral-400 mb-1">
                (06)
              </span>
              <h2 className="text-xl font-semibold tracking-tight">
                {t.modal.tech}
              </h2>
            </div>
            <div className="lg:col-span-8 flex flex-wrap gap-3">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-lg bg-white border border-black/15 text-sm font-medium text-neutral-800 hover:bg-[#111111] hover:text-white transition-colors duration-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center py-8">
            <blockquote className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 leading-snug mb-6">
              “{project.quote}”
            </blockquote>
            <cite className="not-italic text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500">
              {project.quoteAuthor}
            </cite>
          </div>
        </div>
      </section>

      {nextProject && (
        <section
          onClick={() => onSelectProject(nextProject)}
          className="relative bg-[#0d0d0d] text-white py-24 sm:py-32 px-6 sm:px-12 border-t border-white/10 cursor-pointer group overflow-hidden"
        >
          <div className="max-w-6xl mx-auto relative z-10">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400 group-hover:text-white transition mb-4">
              <span>{t.modal.nextProject}</span>
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white group-hover:text-neutral-300 transition">
              {nextProject.title}
            </h2>
            <span className="block mt-4 text-xs font-mono uppercase tracking-widest text-neutral-500">
              {nextProject.category}
            </span>
          </div>
        </section>
      )}
    </div>
  );
};