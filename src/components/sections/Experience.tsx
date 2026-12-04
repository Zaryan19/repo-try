import React, { useRef, useState } from 'react';
import { EXPERIENCE_DATA } from '@/data/config';
import { Briefcase, MapPin, TrendingUp, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      // Respect prefers-reduced-motion
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const cards = gsap.utils.toArray<HTMLElement>('.experience-focus-card');
      if (!cards.length) return;

      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top center+=80',
          end: 'bottom center-=80',
          onEnter: () => {
            setActiveIndex(i);
            gsap.to(card, {
              opacity: 1,
              scale: 1,
              borderColor: '#111111',
              boxShadow: '0 20px 45px rgba(17, 17, 17, 0.08)',
              duration: 0.4,
              ease: 'power2.out',
            });
          },
          onEnterBack: () => {
            setActiveIndex(i);
            gsap.to(card, {
              opacity: 1,
              scale: 1,
              borderColor: '#111111',
              boxShadow: '0 20px 45px rgba(17, 17, 17, 0.08)',
              duration: 0.4,
              ease: 'power2.out',
            });
          },
          onLeave: () => {
            gsap.to(card, {
              opacity: 0.45,
              scale: 0.98,
              borderColor: '#E2DDD2',
              boxShadow: '0 4px 15px rgba(17, 17, 17, 0.02)',
              duration: 0.4,
              ease: 'power2.out',
            });
          },
          onLeaveBack: () => {
            if (i !== 0) {
              gsap.to(card, {
                opacity: 0.45,
                scale: 0.98,
                borderColor: '#E2DDD2',
                boxShadow: '0 4px 15px rgba(17, 17, 17, 0.02)',
                duration: 0.4,
                ease: 'power2.out',
              });
            }
          },
        });
      });

      // Synchronize trigger coordinates
      ScrollTrigger.refresh();
    },
    { scope: containerRef }
  );

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-24 md:py-36 relative z-10 border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Pinned Sticky Editorial Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD2] text-xs font-mono text-[#57534E] shadow-sm">
              <Briefcase className="w-3.5 h-3.5 text-[#111111]" />
              <span>Career Trajectory</span>
            </div>

            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#111111] leading-[1.05]">
              Experience
            </h2>

            <p className="text-sm md:text-base text-[#57534E] leading-relaxed max-w-md">
              A decade-long commitment to performance engineering, design systems, and scaling distributed platforms from inception to millions of active users.
            </p>

            {/* Active Milestone Tracker Indicator (Desktop) */}
            <div className="hidden lg:flex flex-col gap-3 pt-6 border-t border-[#E2DDD2]">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C827A]">
                Milestone Tracker
              </span>
              <div className="space-y-2">
                {EXPERIENCE_DATA.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 text-xs font-mono transition-all duration-300 ${
                      activeIndex === idx
                        ? 'text-[#111111] font-bold translate-x-2'
                        : 'text-[#8C827A]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        activeIndex === idx ? 'bg-[#111111] scale-125' : 'bg-[#E2DDD2]'
                      }`}
                    />
                    <span>{item.period}</span>
                    <span className="text-[10px] opacity-75">· {item.company}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Scroll-Focus List */}
          <div className="lg:col-span-7 space-y-8 md:space-y-12">
            {EXPERIENCE_DATA.map((item, idx) => (
              <div
                key={idx}
                className="experience-focus-card cursor-can-hover p-7 md:p-9 rounded-3xl bg-white border border-[#E2DDD2] transition-all duration-300 space-y-5 shadow-sm will-change-transform [&>*]:pointer-events-none"
                style={{
                  opacity: idx === 0 ? 1 : 0.45,
                  transform: idx === 0 ? 'scale(1)' : 'scale(0.98)',
                }}
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 border-b border-[#E2DDD2] pb-4">
                  <div>
                    <span className="text-xs font-mono font-semibold text-[#8C827A] block mb-1">
                      {item.period}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-[#111111]">
                      {item.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#57534E] mt-1.5">
                      <span className="font-semibold text-[#111111]">{item.company}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Metrics Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111]/5 border border-[#111111]/10 text-[#111111] text-xs font-mono font-semibold self-start sm:self-auto">
                    <TrendingUp className="w-3 h-3 text-emerald-600" />
                    <span>{item.metrics}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-3 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Technology Pills */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {item.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-md bg-[#F5F2EB] border border-[#E2DDD2] text-xs font-mono text-[#57534E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
