import React, { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { useLanguage } from '../context/useLanguage';

const TECH_ICONS = {
  React: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  TypeScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  Laravel: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  PHP: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  PostgreSQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  MySQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  MongoDB: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  Supabase: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
  Docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
};

const SCREEN_EXTS = ['png', 'jpg', 'jpeg', 'webp'];

const KeyScreenCard = ({ shot }) => {
  const base = shot.src.replace(/\.(png|jpe?g|webp)$/i, '');
  const [extIndex, setExtIndex] = useState(0);
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  const handleError = () => {
    if (extIndex < SCREEN_EXTS.length - 1) {
      setExtIndex((value) => value + 1);
    } else {
      setHidden(true);
    }
  };

  return (
    <figure className="group">
      <div className="rounded-2xl overflow-hidden bg-[#111111] border border-black/10 shadow-sm">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#161616] border-b border-white/5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
            {shot.label}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
            <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
            <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
          </span>
        </div>
        <div className="aspect-[16/10] bg-neutral-900 overflow-hidden">
          <img
            src={`${base}.${SCREEN_EXTS[extIndex]}`}
            alt={`${shot.label} screen`}
            onError={handleError}
            className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
          />
        </div>
      </div>
      {shot.caption && (
        <figcaption className="mt-3 text-xs text-neutral-600 leading-relaxed">
          {shot.caption}
        </figcaption>
      )}
    </figure>
  );
};

export const ProjectProcessModal = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
}) => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [ transitioning, setTransitioning ] = useState(false);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'auto' });
      setScrollProgress(0);
    }
  }, [project]);

  const handleSelectNext = (next) => {
    if (transitioning) return;
    setTransitioning(true);
    window.setTimeout(() => {
      onSelectProject(next);
      setTransitioning(false);
    }, 380);
  };

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress(Math.min(100, (el.scrollTop / maxScroll) * 100));
  };

  if (!project) return null;

  const currentIndex = allProjects.findIndex((item) => item.id === project.id);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <div
      key={project.id}
      ref={containerRef}
      onScroll={handleScroll}
      className={`modal-enter fixed inset-0 z-50 overflow-y-auto bg-[#0d0d0d] text-white selection:bg-white selection:text-black ${transitioning ? 'modal-switching' : ''}`}
    >
      <header className="modal-enter__header sticky top-0 z-40 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between px-6 sm:px-12 py-3.5 text-[11px] font-mono tracking-widest uppercase">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-neutral-300 hover:text-white transition cursor-pointer"
          >
            <span>{t.modal.back}</span>
          </button>

          <div className="hidden sm:flex items-center gap-3 text-neutral-400">
            <span>0{project.id}</span>
            <span className="text-white font-semibold">{project.title}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-neutral-400">
              0{project.id} / 0{allProjects.length}
            </span>
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-neutral-300 hover:bg-white hover:text-black transition cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="w-full h-[2px] bg-white/10">
          <div
            className="h-full bg-white transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <section className="modal-enter__content max-w-6xl mx-auto px-6 sm:px-12 pt-14 pb-20">
        <Reveal direction="up">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 mb-4">
            {project.category}
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-12">
            {project.title}
          </h1>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-white/15">
          <Reveal direction="left" delay={80} className="lg:col-span-5">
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
            </a>
          </Reveal>

          <Reveal direction="right" delay={140} className="lg:col-span-7 grid grid-cols-2 gap-y-6 gap-x-8 text-sm">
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
          </Reveal>
        </div>

        <Reveal direction="up" delay={120} className="mt-16">
          <div className="w-full h-[260px] sm:h-[440px] rounded-2xl overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl transform -rotate-[1deg] hover:rotate-0 transition-transform duration-500">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex justify-between items-center mt-5 text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
            <span>{project.fig1Caption}</span>
            <span>{t.modal.scroll}</span>
          </div>
        </Reveal>
      </section>

      <section className="modal-enter__content bg-[#f4f4f2] text-[#111111] py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-12 space-y-24">
          <Reveal direction="up">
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
          </Reveal>

          {project.secondaryImage && (
            <Reveal direction="up" delay={60}>
              <div className="w-full h-[240px] sm:h-[420px] rounded-2xl overflow-hidden bg-neutral-200">
                <img
                  src={project.secondaryImage}
                  alt={project.fig2Caption}
                  className="w-full h-full object-cover grayscale contrast-125"
                />
              </div>
              <p className="mt-3 text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
                {project.fig2Caption}
              </p>
            </Reveal>
          )}

          <Reveal direction="up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-black/10">
            <div className="lg:col-span-4">
              <span className="block text-xs font-mono text-neutral-400 mb-1">
                (02)
              </span>
              <h2 className="text-xl font-semibold tracking-tight">{t.modal.brief}</h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-7 rounded-2xl bg-white border border-black/10 shadow-sm">
                <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border border-black/15 text-neutral-600 mb-5">
                  {t.modal.challenge}
                </span>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              <div className="p-7 rounded-2xl bg-[#111111] text-white shadow-sm">
                <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 text-neutral-300 mb-5">
                  {t.modal.solution}
                </span>
                <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>
          </Reveal>

          {/* (03) DESKTOP & MOBILE DENGAN FRAME MACBOOK & IPHONE */}
          <div className="pt-12 border-t border-black/10 space-y-12">
            <Reveal direction="up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <span className="block text-xs font-mono text-neutral-400 mb-1">
                  (03)
                </span>
                <h2 className="text-xl font-semibold tracking-tight">
                  {t.modal.desktopMobile}
                </h2>
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <p className="md:col-span-6 text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {project.responsiveIntro}
                </p>
                <div className="md:col-span-6 grid grid-cols-3 gap-4">
                  {project.responsiveStats?.map((stat, i) => (
                    <div key={i}>
                      <div className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
                        {stat.value}
                      </div>
                      <div className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 mt-1 leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            </Reveal>

            <Reveal direction="up" delay={80}>
            <div className="relative flex flex-col md:flex-row items-center md:items-end justify-center pt-6 pb-2">
              <div className="w-full md:w-[78%] flex flex-col items-center">
                <div className="w-full rounded-t-2xl bg-[#141414] p-2.5 sm:p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] border border-neutral-800">
                  <div className="flex items-center gap-2 px-3 py-2 bg-[#1e1e1e] rounded-t-lg border-b border-white/5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <div className="mx-auto px-4 py-0.5 rounded-md bg-black/40 border border-white/5 text-[10px] font-mono text-neutral-400 truncate max-w-[220px]">
                      https://{project.appUrl}
                    </div>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-b-lg bg-neutral-900">
                    <img
                      src={project.image}
                      alt={`${project.title} Desktop`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="w-[104%] h-3 sm:h-3.5 bg-gradient-to-b from-neutral-300 via-neutral-200 to-neutral-400 rounded-b-xl shadow-md relative flex justify-center">
                  <div className="w-16 sm:w-24 h-1 bg-neutral-400/80 rounded-b-md" />
                </div>
              </div>

              <div className="relative mt-8 md:mt-0 md:-ml-16 md:-mb-2 w-[215px] sm:w-[230px] shrink-0 z-20">
                <div className="absolute -left-[3px] top-24 w-[3px] h-7 bg-neutral-700 rounded-l-sm" />
                <div className="absolute -left-[3px] top-34 w-[3px] h-11 bg-neutral-700 rounded-l-sm" />
                <div className="absolute -left-[3px] top-48 w-[3px] h-11 bg-neutral-700 rounded-l-sm" />
                <div className="absolute -right-[3px] top-36 w-[3px] h-14 bg-neutral-700 rounded-r-sm" />

                <div className="rounded-[42px] bg-gradient-to-b from-neutral-700 via-neutral-900 to-neutral-800 p-[3px] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.65)]">
                  <div className="rounded-[39px] bg-[#0a0a0a] p-2.5">
                    <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[31px] bg-neutral-900">
                      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-20 h-5 bg-black rounded-full flex items-center justify-end px-2 border border-white/5">
                        <span className="w-2 h-2 rounded-full bg-[#1a1a2e] ring-1 ring-white/10" />
                      </div>

                      <img
                        src={project.mobileImage || project.image}
                        alt={`${project.title} Mobile`}
                        className="w-full h-full object-cover object-top"
                      />

                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 w-24 h-1 bg-white/80 rounded-full shadow-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-neutral-500 uppercase pt-2">
              <span className="px-3 py-1 rounded-full bg-white border border-black/10">
                {t.modal.desktop}
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-black/10">
                {t.modal.mobile}
              </span>
            </div>
            </Reveal>
          </div>

          {project.gallery?.length > 0 && (
            <Reveal direction="up">
            <div className="pt-12 border-t border-black/10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4">
                  <span className="block text-xs font-mono text-neutral-400 mb-1">
                    (04)
                  </span>
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t.modal.keyScreens}
                  </h2>
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.map((shot, i) => (
                    <Reveal key={shot.src} direction="up" delay={i * 80}>
                      <KeyScreenCard shot={shot} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
            </Reveal>
          )}

          <Reveal direction="up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-black/10">
            <div className="lg:col-span-4">
              <span className="block text-xs font-mono text-neutral-400 mb-1">
                (05)
              </span>
              <h2 className="text-xl font-semibold tracking-tight">{t.modal.process}</h2>
            </div>
            <div className="lg:col-span-8 relative">
              <div className="hidden sm:block absolute top-3 left-3 right-3 h-[1px] bg-black/15" />
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 relative">
                {project.process.map((item, i) => (
                  <Reveal key={item.step} direction="up" delay={i * 90}>
                    <div>
                      <div className="w-6 h-6 rounded-full bg-[#f4f4f2] border-2 border-neutral-900 mb-4" />
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                        {item.step}
                      </span>
                      <h3 className="text-base font-bold text-neutral-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
          </Reveal>

          <Reveal direction="up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-black/10">
            <div className="lg:col-span-4">
              <span className="block text-xs font-mono text-neutral-400 mb-1">
                (06)
              </span>
              <h2 className="text-xl font-semibold tracking-tight">{t.modal.features}</h2>
            </div>
            <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
              {project.features.map((feat, idx) => (
                <Reveal key={idx} direction="left" delay={idx * 50}>
                  <div className="py-5 flex items-start sm:items-center gap-6 group hover:pl-2 transition-all duration-200">
                    <span className="text-xs font-mono text-neutral-400">
                      0{idx + 1}
                    </span>
                    <p className="text-base sm:text-lg font-medium text-neutral-900">
                      {feat}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      <section className="modal-enter__content bg-[#0d0d0d] text-white py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-4">
            <span className="block text-xs font-mono text-neutral-500 mb-1">
              (07)
            </span>
            <h2 className="text-xl font-semibold tracking-tight">{t.modal.impact}</h2>
          </Reveal>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {project.impacts.map((metric, idx) => (
              <Reveal key={idx} direction="up" delay={idx * 100}>
                <div>
                  <div className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-2">
                    {metric.value}
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {metric.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="modal-enter__content bg-[#f4f4f2] text-[#111111] py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-6 sm:px-12 space-y-24">
          <Reveal direction="up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="block text-xs font-mono text-neutral-400 mb-1">
                (08)
              </span>
              <h2 className="text-xl font-semibold tracking-tight">
                {t.modal.tech}
              </h2>
            </div>
            <div className="lg:col-span-8 flex flex-wrap gap-3">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-black/15 text-sm font-medium text-neutral-800 hover:bg-[#111111] hover:text-white transition-colors duration-200 shadow-xs"
                >
                  {TECH_ICONS[item] && (
                    <img
                      src={TECH_ICONS[item]}
                      alt={item}
                      className="w-4 h-4 object-contain"
                    />
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
          </Reveal>

          <Reveal direction="up" delay={80}>
          <div className="max-w-3xl mx-auto text-center pt-12 border-t border-black/10">
            <div className="text-5xl font-serif text-neutral-300 leading-none mb-4">
              “
            </div>
            <blockquote className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 leading-snug mb-6">
              {project.quote}
            </blockquote>
            <cite className="not-italic text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500">
              {project.quoteAuthor}
            </cite>
          </div>
          </Reveal>
        </div>
      </section>

      {nextProject && (
        <section
          onClick={() => handleSelectNext(nextProject)}
          className="modal-enter__content relative bg-[#0d0d0d] text-white py-24 sm:py-32 px-6 sm:px-12 border-t border-white/10 cursor-pointer group overflow-hidden"
        >
          <img
            src={nextProject.image}
            alt={nextProject.title}
            className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:scale-105 group-hover:opacity-30 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/70 to-transparent" />

          <div className="max-w-6xl mx-auto relative z-10 flex items-end justify-between gap-6">
            <div>
              <span className="inline-block text-xs font-mono uppercase tracking-widest text-neutral-400 group-hover:text-white transition mb-4">
                {t.modal.nextProject} — 0{nextProject.id}
              </span>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white group-hover:text-neutral-200 transition">
                {nextProject.title}
              </h2>
              <span className="block mt-4 text-xs font-mono uppercase tracking-widest text-neutral-400">
                {nextProject.category}
              </span>
            </div>

            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/25 flex items-center justify-center text-[10px] font-mono tracking-widest group-hover:bg-white group-hover:text-black transition-all shrink-0">
              {t.modal.next}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};