import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPos = window.scrollY;
      const pct = totalHeight > 0 ? (scrollPos / totalHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, pct)));

      // Detect active section
      const sections = ['home', 'skills', 'experience', 'projects', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.2) {
            setActiveSection(sectionId.charAt(0).toUpperCase() + sectionId.slice(1));
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Edge Clean Jet Black Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[100] bg-[#E2DDD2]/60">
        <div
          className="h-full bg-[#111111] transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating Minimal Scroll Indicator on Right (Desktop only) */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4 select-none pointer-events-none">
        {/* Vertical writing-mode prevents rotated text from overlapping the progress bar when section names vary in length */}
        <div className="text-[11px] font-mono leading-none tracking-widest tabular-nums font-medium text-[#57534E] [writing-mode:vertical-rl] whitespace-nowrap">
          {activeSection} · {Math.round(progress)}%
        </div>
        <div className="w-[2px] h-24 shrink-0 bg-[#E2DDD2] rounded-full relative overflow-hidden">
          <div
            className="w-full bg-[#111111] transition-all duration-100"
            style={{ height: `${progress}%` }}
          />
        </div>
      </div>
    </>
  );
};
