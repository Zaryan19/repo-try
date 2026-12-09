import React, { useRef, useState } from 'react';
import { SKILLS_DATA } from '@/data/config';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const toolsScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollTools = (direction: 'left' | 'right') => {
    if (!toolsScrollRef.current) return;
    const amount = 260;
    toolsScrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="skills" className="py-24 md:py-36 relative z-10 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-foreground">
              Tech Stack
            </h2>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10 pb-4 border-b border-border/60">
          {SKILLS_DATA.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`cursor-can-hover px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 [&>*]:pointer-events-none ${
                activeCategory === idx
                  ? 'bg-foreground text-background font-semibold shadow-md'
                  : 'bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-elevated border border-border'
              }`}
            >
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Active Category Description */}
        <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-2xl leading-relaxed">
          {SKILLS_DATA[activeCategory].description}
        </p>

        {/* Minimal Skill Items Grid: Logo + Name only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7">
          {SKILLS_DATA[activeCategory].skills.map((skill, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <img
                src={skill.logo}
                alt={skill.name}
                loading="lazy"
                className="w-9 h-9 object-contain shrink-0"
              />
              <span className="text-sm sm:text-base font-medium text-[#111111]">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Scrollable Core Tools Bar with Left/Right Buttons */}
        <div className="mt-16 pt-8 border-t border-border/40 relative flex items-center gap-3 select-none">
          <button
            type="button"
            onClick={() => scrollTools('left')}
            aria-label="Scroll tools left"
            className="cursor-can-hover w-8 h-8 rounded-full bg-surface border border-border hover:border-border-hover flex items-center justify-center text-foreground shrink-0 transition-colors shadow-sm [&>*]:pointer-events-none"
          >
            <ChevronLeft className="w-4 h-4 pointer-events-none" />
          </button>

          <div
            ref={toolsScrollRef}
            className="flex items-center gap-3 overflow-x-auto scroll-smooth no-scrollbar py-1"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {[
              "HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Framer Motion",
              "Node.js", "Express.js", "PHP", "Laravel", "PostgreSQL", "MySQL",
              "Supabase", "Firebase", "RESTful API", "Unity", "Figma",
              "Cisco Packet Tracer", "Git", "GitHub", "Postman", "VS Code", "Canva"
            ].map((tool, i) => (
              <span
                key={i}
                className="px-4 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-muted-foreground whitespace-nowrap shrink-0 hover:border-foreground/40 hover:text-foreground transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTools('right')}
            aria-label="Scroll tools right"
            className="cursor-can-hover w-8 h-8 rounded-full bg-surface border border-border hover:border-border-hover flex items-center justify-center text-foreground shrink-0 transition-colors shadow-sm [&>*]:pointer-events-none"
          >
            <ChevronRight className="w-4 h-4 pointer-events-none" />
          </button>
        </div>
      </div>
    </section>
  );
};
