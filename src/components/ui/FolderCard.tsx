import React, { useRef, useState, useCallback, useEffect } from 'react';
import { gsap } from 'gsap';
import type { FolderItem } from '@/data/folderData';

// ─── Spring easing (matches Framer Motion spring feel) ───────────────────────
const SPRING = 'cubic-bezier(0.22, 1, 0.36, 1)';

// ─── Per-file animation targets when folder is OPEN ──────────────────────────
// Files are ordered front-to-back (index 0 = topmost visible file)
const FILE_OPEN_STATES = [
  { y: -72, rotate: -6, x: 4 },   // front file  — rises highest, tilts left
  { y: -50, rotate: 3, x: -6 },   // second file
  { y: -32, rotate: -2, x: 8 },   // third file
  { y: -16, rotate: 5, x: -4 },   // back file   — barely peeks out
] as const;

// Resting positions inside the folder (subtle random-ish offsets)
const FILE_CLOSED_STATES = [
  { y: 0, rotate: -2.5, x: 3 },
  { y: 0, rotate: 3.0, x: -4 },
  { y: 0, rotate: -1.0, x: 5 },
  { y: 0, rotate: 4.0, x: -2 },
] as const;

interface FolderCardProps {
  folder: FolderItem;
  onSelect: (id: string) => void;
}

export const FolderCard: React.FC<FolderCardProps> = ({ folder, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const filesRef = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const isMobile =
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

  // ── Build / rebuild the GSAP timeline ─────────────────────────────────────
  const buildTimeline = useCallback(() => {
    if (tlRef.current) tlRef.current.kill();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ paused: true });

    filesRef.current.forEach((el, i) => {
      if (!el) return;
      const open = FILE_OPEN_STATES[i] ?? FILE_OPEN_STATES[FILE_OPEN_STATES.length - 1];
      const closed = FILE_CLOSED_STATES[i] ?? FILE_CLOSED_STATES[FILE_CLOSED_STATES.length - 1];

      tl.fromTo(
        el,
        { y: closed.y, rotate: closed.rotate, x: closed.x },
        {
          y: open.y,
          rotate: open.rotate,
          x: open.x,
          duration: 0.55,
          ease: SPRING,
        },
        i * 0.04 // 40ms stagger
      );
    });

    tlRef.current = tl;
  }, []);

  useEffect(() => {
    buildTimeline();
    return () => {
      tlRef.current?.kill();
    };
  }, [buildTimeline]);

  // ── Open / close helpers ───────────────────────────────────────────────────
  const open = useCallback(() => {
    tlRef.current?.play();
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    tlRef.current?.reverse();
    setIsOpen(false);
  }, []);

  const toggle = useCallback(() => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  }, [isOpen, open, close]);

  // ── Desktop hover handlers ─────────────────────────────────────────────────
  const handleMouseEnter = () => {
    if (!isMobile) open();
  };
  const handleMouseLeave = () => {
    if (!isMobile) close();
  };

  // ── Click — navigate to folder showcase section ───────────────────────────
  const handleClick = () => {
    if (isMobile) toggle();
    setTimeout(() => onSelect(folder.id), isMobile ? 320 : 0);
  };

  return (
    <div
      ref={cardRef}
      className="cursor-can-hover relative flex flex-col cursor-pointer select-none"
      style={{ paddingTop: '90px' }} // headroom for files rising up
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`Open ${folder.title} folder`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* ── Files layer — rendered ABOVE back panel, BELOW front pocket ── */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-end justify-center pointer-events-none"
        style={{ zIndex: 2, bottom: '30%', height: '70%' }}
      >
        {[...folder.images].reverse().map((src, reversedIdx) => {
          const i = folder.images.length - 1 - reversedIdx;
          const closed =
            FILE_CLOSED_STATES[i] ?? FILE_CLOSED_STATES[FILE_CLOSED_STATES.length - 1];

          return (
            <div
              key={i}
              ref={(el) => {
                filesRef.current[i] = el;
              }}
              className="absolute"
              style={{
                width: '85%',
                transform: `translateY(${closed.y}px) rotate(${closed.rotate}deg) translateX(${closed.x}px)`,
                zIndex: i + 1,
                bottom: 0,
                willChange: 'transform',
              }}
            >
              <div
                className="w-full overflow-hidden rounded-xl border border-[#E2DDD2] shadow-[0_8px_24px_rgba(17,17,17,0.08)] bg-white"
                style={{ aspectRatio: '16/10' }}
              >
                <img
                  src={src}
                  alt=""
                  draggable={false}
                  className="w-full h-full object-cover"
                  style={{ display: 'block' }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Folder back panel (tab + body) ── */}
      <div className="relative pointer-events-none" style={{ zIndex: 1 }}>
        {/* Tab */}
        <div
          className="absolute -top-[18px] left-6 h-[22px] rounded-t-[10px] bg-[#EFECE4] border-t border-x border-[#E2DDD2]"
          style={{
            width: '38%',
            boxShadow: `inset 0 2px 0 ${folder.accent}55`,
          }}
        />
        {/* Body */}
        <div
          className="relative w-full overflow-hidden bg-[#EFECE4] border border-[#E2DDD2]"
          style={{
            height: '220px',
            borderRadius: '4px 18px 18px 18px',
          }}
        >
          {/* Accent strip along top edge */}
          <div
            className="absolute top-0 inset-x-0 h-[2px] opacity-70"
            style={{
              background: `linear-gradient(90deg, ${folder.accent}00, ${folder.accent}, ${folder.accent}00)`,
            }}
          />
        </div>
      </div>

      {/* ── Front pocket (editorial frosted white/cream glass cover) ── */}
      <div
        className="absolute inset-x-0 bottom-0 overflow-hidden pointer-events-none border-t border-white/80 shadow-[0_12px_32px_rgba(17,17,17,0.06)]"
        style={{
          height: '65%',
          zIndex: 3,
          borderRadius: '0 0 18px 18px',
          background:
            'linear-gradient(to top, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.82) 60%, rgba(255,255,255,0.45) 100%)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      />

      {/* ── Bottom meta bar ── */}
      <div
        className="absolute bottom-0 inset-x-0 flex items-end justify-between px-5 pb-4 pointer-events-none"
        style={{ zIndex: 4 }}
      >
        {/* Count + Title */}
        <div className="flex flex-col leading-none">
          <span
            className="font-display text-[28px] font-bold tabular-nums text-[#111111]"
            style={{ letterSpacing: '-0.03em', lineHeight: 1 }}
          >
            {folder.count}
          </span>
          <span
            className="text-xs font-mono font-medium mt-1 text-[#57534E]"
            style={{ letterSpacing: '0.01em' }}
          >
            {folder.title}
          </span>
        </div>

        {/* Three-dot indicator */}
        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-[#111111]/5 border border-[#E2DDD2]">
          <span className="text-[13px] font-bold leading-none tracking-tighter text-[#57534E]">
            •••
          </span>
        </div>
      </div>
    </div>
  );
};
