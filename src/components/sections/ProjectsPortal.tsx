import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsPortal: React.FC = () => {
  const portalRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        return;
      }

      const isMobile = window.innerWidth < 768;
      const exitScale = isMobile ? 26 : 42;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: portalRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      /**
       * Phase 1 — Hold (0 → 25%)
       * Text and subtitle sit still at their natural state.
       * We animate nothing here — just give the user a moment before the zoom.
       * Using a no-op tween to occupy the duration slot.
       */
      tl.to(subtitleRef.current, { opacity: 1, duration: 0.25 }, 0);

      /**
       * Phase 2 — Subtitle fade out (25% → 40%)
       * Hint disappears as the user commits to scrolling through.
       */
      tl.to(subtitleRef.current, { opacity: 0, duration: 0.15 }, 0.25);

      /**
       * Phase 3 — Portal zoom (40% → 100%)
       * Text scales up from its natural size, centered on the 'O',
       * dissolving into the projects section behind it.
       */
      tl.fromTo(
        textRef.current,
        { scale: 1, opacity: 1 },
        { scale: exitScale, opacity: 0, ease: 'power1.in', duration: 0.6 },
        0.4
      );

      ScrollTrigger.refresh();
    },
    { scope: portalRef }
  );

  return (
    <div
      ref={portalRef}
      className="relative w-full h-screen overflow-hidden bg-[#F5F2EB] flex items-center justify-center select-none"
      style={{ overflowX: 'hidden' }}
    >
      {/* Background architectural grid */}
      <div className="absolute inset-0 cosmic-grid opacity-60 pointer-events-none" />

      {/* Scroll hint — visible on entry, fades before zoom */}
      <div
        ref={subtitleRef}
        className="absolute top-16 md:top-20 z-10 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-[#8C827A]">
          Scroll Down to Enter Showcase
        </span>
        <ArrowDown className="w-3.5 h-3.5 text-[#57534E] animate-bounce" />
      </div>

      {/**
       * PROJECTS text — always visible at natural scale on entry.
       * Only animates (zoom + fade) when user scrolls down.
       * scrub: true means scrolling back up reverses the animation,
       * returning the text to scale 1 / opacity 1 exactly.
       */}
      <div
        ref={textRef}
        className="font-display font-black text-[18vw] md:text-[14vw] tracking-tighter text-[#111111] leading-none whitespace-nowrap will-change-transform"
        style={{
          transformOrigin: '43% 52%',
        }}
      >
        PROJECTS
      </div>
    </div>
  );
};