import React, { useEffect, useRef, useState, useCallback } from 'react';
import { EXPERIENCE_DATA } from '@/data/config';
import { MapPin, TrendingUp, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lineMetrics, setLineMetrics] = useState({
    top: 0,
    totalHeight: 0,
    fillHeight: 0,
  });

  const updateLineMetrics = useCallback(() => {
    const container = timelineRef.current;
    const firstNode = nodeRefs.current[0];
    const lastNode = nodeRefs.current[EXPERIENCE_DATA.length - 1];
    const activeNode = nodeRefs.current[activeIndex];

    if (!container || !firstNode || !lastNode || !activeNode) return;

    const containerRect = container.getBoundingClientRect();
    const firstRect = firstNode.getBoundingClientRect();
    const lastRect = lastNode.getBoundingClientRect();
    const activeRect = activeNode.getBoundingClientRect();

    const firstCenterY = firstRect.top - containerRect.top + firstRect.height / 2;
    const lastCenterY = lastRect.top - containerRect.top + lastRect.height / 2;
    const activeCenterY = activeRect.top - containerRect.top + activeRect.height / 2;

    setLineMetrics({
      top: firstCenterY,
      totalHeight: Math.max(0, lastCenterY - firstCenterY),
      fillHeight: Math.max(0, activeCenterY - firstCenterY),
    });
  }, [activeIndex]);

  useEffect(() => {
    updateLineMetrics();
    window.addEventListener('resize', updateLineMetrics);
    return () => window.removeEventListener('resize', updateLineMetrics);
  }, [updateLineMetrics]);

  useGSAP(
    () => {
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Pinned Sticky Editorial Info */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#111111] leading-[1.05]">
              Experience
            </h2>

            <p className="text-sm md:text-base text-[#57534E] leading-relaxed max-w-md">
              A decade-long commitment to performance engineering, design systems, and scaling distributed platforms from inception to millions of active users.
            </p>
          </div>

          {/* Right Column: Vertical Timeline + Experience Cards */}
          <div className="lg:col-span-8">
            <div ref={timelineRef} className="relative">
              {/* Continuous 2px vertical track line behind nodes */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] md:left-[171px] w-[2px] bg-[#ddd6c7] pointer-events-none"
                style={{
                  top: `${lineMetrics.top}px`,
                  height: `${lineMetrics.totalHeight}px`,
                }}
              />

              {/* Animated solid black progress fill from first node to active node */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] md:left-[171px] w-[2px] bg-[#111111] pointer-events-none"
                style={{
                  top: `${lineMetrics.top}px`,
                  height: `${lineMetrics.fillHeight}px`,
                  transition: 'height 400ms ease',
                }}
              />

              <div className="space-y-8 md:space-y-12">
                {EXPERIENCE_DATA.map((item, idx) => {
                  const isActive = activeIndex === idx;

                  return (
                    <div
                      key={idx}
                      className="grid grid-cols-[24px_1fr] md:grid-cols-[190px_1fr] gap-4 md:gap-8 items-start relative"
                    >
                      {/* Left Cell: Year/Company Label (desktop) + Circular Node */}
                      <div className="flex items-start justify-center md:justify-end gap-4 pt-2 relative">
                        {/* Year + Company label (desktop only; mobile shows period inside card above title) */}
                        <div
                          className={`hidden md:block text-right transition-colors duration-300 ${
                            isActive ? 'text-[#111111]' : 'text-[#8C827A]'
                          }`}
                        >
                          <div
                            className={`text-xs font-mono leading-tight ${
                              isActive ? 'font-semibold' : 'font-normal'
                            }`}
                          >
                            {item.period}
                          </div>
                          <div className="text-[11px] font-sans mt-0.5 truncate max-w-[145px]">
                            {item.company}
                          </div>
                        </div>

                        {/* Node column (24px wide, centered at left-[11px] / md:left-[171px]) */}
                        <div className="w-6 h-4 flex items-center justify-center shrink-0 relative z-10">
                          <span
                            ref={(el) => {
                              nodeRefs.current[idx] = el;
                            }}
                            className={`rounded-full transition-all duration-300 ${
                              isActive
                                ? 'w-4 h-4 bg-[#111111] border-2 border-[#111111]'
                                : 'w-[10px] h-[10px] bg-[#F5F2EB] border-2 border-[#8C827A]'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Right Cell: Experience Card */}
                      <div
                        className="experience-focus-card p-7 md:p-9 rounded-3xl bg-white border border-[#E2DDD2] transition-all duration-300 space-y-5 shadow-sm will-change-transform"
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
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
