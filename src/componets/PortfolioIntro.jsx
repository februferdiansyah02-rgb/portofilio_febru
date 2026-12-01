import React, { useState, useEffect, useRef } from 'react';

const TECH_ORBIT = [
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
  { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
  { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
];

export const PortfolioIntro = ({ onComplete, onTriggerScramble }) => {
  const [phase, setPhase] = useState('scatter');
  const [logStep, setLogStep] = useState(1);

  const progressTextRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  const onScrambleRef = useRef(onTriggerScramble);

  useEffect(() => {
    onCompleteRef.current = onComplete;
    onScrambleRef.current = onTriggerScramble;
  }, [onComplete, onTriggerScramble]);

  useEffect(() => {
    let rafId;
    const startTime = performance.now();
    const duration = 2400;

    const updateCounter = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      if (progressTextRef.current) {
        progressTextRef.current.textContent = `${String(pct).padStart(3, '0')}%`;
      }
      if (pct < 100) {
        rafId = requestAnimationFrame(updateCounter);
      }
    };

    const startDelay = setTimeout(() => {
      rafId = requestAnimationFrame(updateCounter);
    }, 80);

    const t1 = setTimeout(() => setLogStep(2), 350);
    const t2 = setTimeout(() => {
      setPhase('orbit');
      setLogStep(4);
    }, 850);
    const t3 = setTimeout(() => {
      setPhase('collapse');
      setLogStep(5);
    }, 2200);
    const t4 = setTimeout(() => {
      setPhase('reveal');
      if (onScrambleRef.current) onScrambleRef.current();
    }, 2550);
    const t5 = setTimeout(() => {
      if (onCompleteRef.current) onCompleteRef.current();
    }, 3350);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(startDelay);
      [t1, t2, t3, t4, t5].forEach(clearTimeout);
    };
  }, []);

  const isRevealing = phase === 'reveal';

  return (
    <div
      className="fixed inset-0 z-[9999] bg-[#0a0a0a] text-white overflow-hidden select-none flex items-center justify-center"
      style={{
        opacity: isRevealing ? 0 : 1,
        transition: 'opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: isRevealing ? 'none' : 'auto',
        willChange: 'opacity',
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="absolute top-6 left-6 sm:left-10 flex items-center gap-3 z-20">
        <span className="text-lg font-black tracking-tighter text-white">
          FEB
        </span>
        <span className="text-[10px] font-mono tracking-[0.25em] text-neutral-500 uppercase">
          // INITIALIZING
        </span>
      </div>

      <div
        ref={progressTextRef}
        className="absolute top-6 right-6 sm:right-10 text-xs font-mono tracking-widest text-neutral-400 z-20 tabular-nums"
      >
        000%
      </div>

      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{
          animation:
            phase === 'orbit' ? 'spinOrbit 12s linear infinite' : 'none',
          willChange: 'transform',
        }}
      >
        {TECH_ORBIT.map((item, idx) => {
          const total = TECH_ORBIT.length;
          const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;

          const scatterRadius = 360 + (idx % 3) * 120;
          const orbitRadius = 155;

          const radius =
            phase === 'scatter'
              ? scatterRadius
              : phase === 'orbit'
              ? orbitRadius
              : 0;

          const x = Math.round(Math.cos(angle) * radius);
          const y = Math.round(Math.sin(angle) * radius);

          const scale =
            phase === 'scatter'
              ? 0.65
              : phase === 'orbit'
              ? 1
              : 0;

          return (
            <div
              key={item.name}
              style={{
                transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                opacity: phase === 'collapse' || isRevealing ? 0 : 1,
                transition:
                  phase === 'orbit'
                    ? 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease'
                    : 'transform 0.4s cubic-bezier(0.55, 0, 1, 0.45), opacity 0.3s ease',
                willChange: 'transform, opacity',
              }}
              className="absolute w-11 h-11 rounded-full bg-[#161616] border border-white/15 flex items-center justify-center p-2.5"
            >
              <img
                src={item.icon}
                alt={item.name}
                decoding="async"
                className={`w-full h-full object-contain ${
                  item.name === 'GitHub' || item.name === 'Express'
                    ? 'invert'
                    : ''
                }`}
              />
            </div>
          );
        })}

        <div
          style={{
            transform:
              phase === 'collapse'
                ? 'scale(1)'
                : isRevealing
                ? 'scale(18)'
                : 'scale(0)',
            opacity: isRevealing ? 0 : 1,
            transition: isRevealing
              ? 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease 0.15s'
              : 'transform 0.3s ease-out',
            willChange: 'transform, opacity',
          }}
          className="absolute w-24 h-24 rounded-full bg-white pointer-events-none"
        />
      </div>

      <div className="absolute bottom-6 left-6 sm:left-10 font-mono text-[11px] leading-relaxed space-y-0.5 z-20">
        <div className="text-neutral-200">$ npm run build-portfolio</div>
        {logStep >= 2 && (
          <div className="text-neutral-500">  resolving 3D technologies</div>
        )}
        {logStep >= 4 && (
          <>
            <div className="text-emerald-400">  ✓ 21/21</div>
            <div className="text-neutral-500">  linking frontend</div>
          </>
        )}
        {logStep >= 5 && (
          <div className="text-neutral-500">  deploying to production</div>
        )}
      </div>

      <div className="absolute bottom-6 right-6 sm:right-10 text-right font-mono text-[10px] tracking-[0.2em] text-neutral-500 uppercase z-20">
        <div>PORTFOLIO 2026</div>
        <div className="text-neutral-600">FEBRU FERDIANSYAH</div>
      </div>

      <style>{`
        @keyframes spinOrbit {
          from { transform: rotate3d(0, 0, 1, 0deg); }
          to { transform: rotate3d(0, 0, 1, 360deg); }
        }
      `}</style>
    </div>
  );
};