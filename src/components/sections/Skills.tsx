import React, { useState } from 'react';
import { SKILLS_DATA } from '@/data/config';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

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

        {/* Skill Pills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {SKILLS_DATA[activeCategory].skills.map((skill, idx) => {
            const isHovered = hoveredSkill === skill.name;
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="cursor-can-hover group relative p-4 rounded-2xl bg-surface border border-border/80 hover:border-border-hover transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 [&>*]:pointer-events-none"
                style={{
                  boxShadow: isHovered && skill.badgeColor
                    ? `0 10px 30px -10px ${skill.badgeColor}40`
                    : undefined,
                }}
              >
                {/* Ambient glow highlight */}
                <div
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl pointer-events-none"
                  style={{ backgroundColor: skill.badgeColor || '#6366f1' }}
                />

                <div className="flex items-center justify-between mb-3 pointer-events-none">
                  <span
                    className="w-2.5 h-2.5 rounded-full pointer-events-none"
                    style={{ backgroundColor: skill.badgeColor || '#6366f1' }}
                  />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors pointer-events-none">
                    {skill.level}
                  </span>
                </div>

                <div className="pointer-events-none">
                  <h4 className="font-semibold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors pointer-events-none">
                    {skill.name}
                  </h4>
                </div>
              </div>
            );
          })}
        </div>

        {/* Infinite Velocity Marquee of All Core Tools */}
        <div className="mt-16 pt-8 border-t border-border/40 overflow-hidden relative select-none">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          <div className="flex w-max gap-4 animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused]">
            {[
              "TypeScript", "React 19", "GSAP ScrollTrigger", "Lenis Smooth Scroll",
              "Tailwind CSS", "Node.js", "Go", "PostgreSQL", "Redis",
              "Docker", "Cloudflare Workers", "WebSockets", "Vite", "Turborepo"
            ].map((tool, i) => (
              <span
                key={i}
                className="cursor-can-hover px-4 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-muted-foreground flex items-center gap-2 hover:border-foreground/40 hover:text-foreground transition-colors [&>*]:pointer-events-none"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pointer-events-none" />
                <span className="pointer-events-none">{tool}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
