import React, { useRef } from 'react';
import { PERSONAL_CONFIG } from '@/data/config';
import { ArrowDownRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      // 1. Subtle parallax on inner portrait during scroll (only y-axis, no conflict with outer flex centering)
      gsap.to(portraitRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 70,
        ease: 'none',
      });

      // 2. Smooth 60fps+ delta-normalized infinite horizontal marquee with gentle scroll direction flip
      let xPercent = 0;
      let direction = -1; // -1 moves to left, 1 moves to right
      const baseSpeed = 0.015; // Slow, calm editorial pace
      let currentSpeed = baseSpeed;
      let lastTime = performance.now();
      let rafId: number;

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          direction = self.direction === 1 ? -1 : 1;
          currentSpeed = baseSpeed + Math.min(Math.abs(self.getVelocity() / 12000), 0.05);
        },
      });

      const animateMarquee = (now: number) => {
        const dt = Math.min((now - lastTime) / 16.6667, 3); // Normalize to 60fps
        lastTime = now;

        if (xPercent <= -50) {
          xPercent += 50;
        } else if (xPercent > 0) {
          xPercent -= 50;
        }

        if (marqueeTrackRef.current) {
          gsap.set(marqueeTrackRef.current, { xPercent });
        }

        currentSpeed += (baseSpeed - currentSpeed) * 0.05;
        xPercent += currentSpeed * direction * dt;

        rafId = requestAnimationFrame(animateMarquee);
      };

      rafId = requestAnimationFrame(animateMarquee);

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
      };
    },
    { scope: heroRef }
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="h-screen min-h-[680px] w-full relative overflow-hidden bg-[#E8E3D9] select-none"
    >
      {/* Editorial subtle architectural dot texture */}
      <div className="absolute inset-0 cosmic-grid opacity-40 pointer-events-none" />

      {/* Centered Full-Height Editorial Portrait (Background/Midground Layer, z-10) */}
      {/* Outer container ensures 100% dead-centered horizontal positioning without transform collision */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center md:justify-end md:pr-[310px] lg:pr-[360px] items-end pointer-events-none select-none z-10 h-[86vh] max-h-[860px]">
        <div
          ref={portraitRef}
          className="h-full w-auto max-w-[44vw] md:max-w-[420px] flex items-end justify-center pointer-events-none select-none will-change-transform"
        >
          <img
            src={PERSONAL_CONFIG.heroPortrait}
            alt={PERSONAL_CONFIG.name}
            className="h-full w-auto max-h-[860px] max-w-[44vw] md:max-w-[420px] object-contain object-bottom pointer-events-none select-none drop-shadow-[0_20px_45px_rgba(17,17,17,0.16)]"
            onError={(e) => {
              // Graceful fallback to transparent SVG silhouette if offline
              (e.target as HTMLImageElement).src =
                'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><path d="M300,160 C360,160 410,210 410,270 C410,330 360,380 300,380 C240,380 190,330 190,270 C190,210 240,160 300,160 Z M120,780 C120,530 200,430 300,430 C400,430 480,530 480,780 Z" fill="%23222222" opacity="0.85"/></svg>';
            }}
          />
        </div>
      </div>

      {/* Left-Edge Location Pill Badge (z-20, Left Side) */}
      <div
        className="cursor-can-hover absolute left-0 top-[52%] -translate-y-1/2 z-20 flex items-center pl-5 sm:pl-7 pr-2.5 sm:pr-3 py-2.5 sm:py-3 rounded-r-full bg-[#111111] text-[#F5F2EB] shadow-[0_12px_32px_rgba(17,17,17,0.22)] transition-transform duration-300 hover:translate-x-2 [&>*]:pointer-events-none"
      >
        <div className="flex flex-col text-[11px] sm:text-xs font-sans font-medium leading-tight mr-3.5 sm:mr-5 text-[#F5F2EB]/90">
          {PERSONAL_CONFIG.locationDisplay.line1 && (
            <span>{PERSONAL_CONFIG.locationDisplay.line1}</span>
          )}
          <span>{PERSONAL_CONFIG.locationDisplay.line2}</span>
          <span className="font-semibold text-white tracking-wide">{PERSONAL_CONFIG.locationDisplay.line3}</span>
        </div>
        <div className="w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 rounded-full bg-[#3A3835] flex items-center justify-center shrink-0 shadow-inner">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#F5F2EB] animate-[spin_12s_linear_infinite]"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            <path d="M2 12h20" />
          </svg>
        </div>
      </div>

      {/* Right-Side Role Typography (z-20, positioned cleanly in right cream space to avoid portrait overlap) */}
      <div className="absolute right-6 md:right-10 lg:right-12 top-[36%] sm:top-[42%] -translate-y-1/2 z-20 max-w-[260px] lg:max-w-[300px] flex flex-col items-start pointer-events-none select-none">
        <ArrowDownRight className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 mb-3 sm:mb-4 text-[#111111]" />
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-[1.18] tracking-tight text-[#111111] font-sans">
          <span>{PERSONAL_CONFIG.heroRoleLines[0]}</span>
          <br />
          <span>{PERSONAL_CONFIG.heroRoleLines[1]}</span>
        </div>
      </div>

      {/* Oversized Infinite Scroll-Direction-Reactive Name Marquee (z-20, Lower Foreground) */}
      {/* Side-by-side flex track with two identical non-overlapping span groups */}
      <div className="absolute bottom-[4%] sm:bottom-[5%] md:bottom-[6%] left-0 w-full overflow-hidden pointer-events-none select-none z-20">
        <div ref={marqueeTrackRef} className="flex w-max whitespace-nowrap will-change-transform">
          {/* Group 1 */}
          <div className="flex whitespace-nowrap">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={`m1-${i}`}
                className="text-[17vw] sm:text-[15vw] md:text-[12vw] font-normal tracking-[-0.03em] leading-[1.15] text-white select-none whitespace-nowrap drop-shadow-[0_4px_30px_rgba(17,17,17,0.12)] pr-8 sm:pr-12"
              >
                {PERSONAL_CONFIG.name} —&nbsp;
              </span>
            ))}
          </div>

          {/* Group 2 (Identical duplicate inline, guaranteed zero collision/overlap) */}
          <div className="flex whitespace-nowrap" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={`m2-${i}`}
                className="text-[17vw] sm:text-[15vw] md:text-[12vw] font-normal tracking-[-0.03em] leading-[1.15] text-white select-none whitespace-nowrap drop-shadow-[0_4px_30px_rgba(17,17,17,0.12)] pr-8 sm:pr-12"
              >
                {PERSONAL_CONFIG.name} —&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
