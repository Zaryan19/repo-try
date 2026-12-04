import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_CONFIG } from '@/data/config';
import { PROJECTS_DATA } from '@/data/projects';
import { ArrowUpRight, Github, Linkedin, Mail, X } from 'lucide-react';

interface FullScreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', hint: '01 · Origin & Mission' },
  { label: 'Skills', href: '#skills', hint: '02 · Tooling & Strengths' },
  { label: 'Experience', href: '#experience', hint: '03 · Trajectory & Impact' },
  { label: 'Projects', href: '#projects', hint: '04 · Selected Works' },
  { label: 'Contact', href: '#contact', hint: '05 · Get in Touch' },
];

export const FullScreenMenu: React.FC<FullScreenMenuProps> = ({ isOpen, onClose }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);

  // Esc key listener to close menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    onClose();
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 280);
  };

  // Associated preview data for each nav link
  const previews = [
    {
      title: PERSONAL_CONFIG.name,
      subtitle: PERSONAL_CONFIG.headline,
      tag: 'Creative Developer Portfolio',
      accent: '#6366f1',
    },
    {
      title: 'Skills & Architecture',
      subtitle: 'GPU-accelerated interfaces, modern TypeScript, and fault-tolerant edge clusters.',
      tag: 'Technical Core',
      accent: '#10b981',
    },
    {
      title: 'Professional Trajectory',
      subtitle: '6+ years leading frontend teams, slashing latency, and scaling web apps to millions.',
      tag: 'Proven Track Record',
      accent: '#f59e0b',
    },
    {
      title: 'Featured Case Studies',
      subtitle: 'Deep-dive into 6 production systems engineered with zero compromises.',
      tag: 'Portfolio Highlights',
      accent: '#ec4899',
    },
    {
      title: 'Start A Conversation',
      subtitle: 'Open for high-impact technical leadership, consulting, and ambitious products.',
      tag: 'Availability: Immediate',
      accent: '#38bdf8',
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#111111] text-[#F5F2EB] flex flex-col justify-between p-6 md:p-12 lg:p-16 overflow-y-auto"
        >
          {/* Top Bar inside Menu */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#A8A29E]">
                Navigation Index
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close navigation overlay"
              className="cursor-can-hover px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 flex items-center gap-2 text-[#F5F2EB] font-mono text-xs transition-colors [&>*]:pointer-events-none"
            >
              <X className="w-4 h-4 text-rose-400" />
              <span>ESC</span>
            </button>
          </div>

          {/* Asymmetric 2-Column Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto py-8">
            {/* Left Column: Oversized Navigation Links */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                >
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="cursor-can-hover group flex items-baseline gap-4 text-left w-full focus:outline-none [&>*]:pointer-events-none"
                  >
                    <span className="font-mono text-xs md:text-sm text-zinc-500 group-hover:text-[#F5F2EB] transition-colors pointer-events-none">
                      {link.hint.split('·')[0]}
                    </span>
                    <span className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#E2DDD2] group-hover:text-white group-hover:translate-x-3 transition-all duration-300 pointer-events-none">
                      {link.label}
                    </span>
                    <ArrowUpRight className="w-6 h-6 text-zinc-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200 pointer-events-none" />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Right Column: Dynamic Preview Card (Hidden on small screens) */}
            <div className="hidden lg:col-span-5 lg:flex flex-col justify-center">
              <motion.div
                key={hoveredIdx}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 relative overflow-hidden shadow-2xl"
              >
                <div
                  className="w-12 h-1 rounded-full mb-6"
                  style={{ backgroundColor: previews[hoveredIdx].accent }}
                />
                <span className="text-xs font-mono uppercase tracking-widest text-[#A8A29E] block mb-2">
                  {previews[hoveredIdx].tag}
                </span>
                <h3 className="text-2xl font-bold text-white mb-3 font-display">
                  {previews[hoveredIdx].title}
                </h3>
                <p className="text-sm text-[#A8A29E] leading-relaxed mb-6">
                  {previews[hoveredIdx].subtitle}
                </p>

                {/* Quick project teaser preview if on Projects link */}
                {hoveredIdx === 3 && (
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800">
                    {PROJECTS_DATA.slice(0, 2).map((p) => (
                      <div key={p.id} className="p-2.5 rounded-xl bg-black/60 border border-zinc-800 text-[11px]">
                        <span className="font-semibold text-white block truncate">{p.title}</span>
                        <span className="text-zinc-400 font-mono">{p.category}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>

          {/* Footer Strip */}
          <div className="border-t border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#A8A29E]">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-white" />
              <a
                href={`mailto:${PERSONAL_CONFIG.email}`}
                className="cursor-can-hover hover:text-white transition-colors underline decoration-dotted [&>*]:pointer-events-none"
              >
                {PERSONAL_CONFIG.email}
              </a>
            </div>

            <div className="flex items-center gap-6">
              <a
                href={PERSONAL_CONFIG.socials.github}
                target="_blank"
                rel="noreferrer"
                className="cursor-can-hover hover:text-white transition-colors flex items-center gap-1.5 [&>*]:pointer-events-none"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
              <a
                href={PERSONAL_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="cursor-can-hover hover:text-white transition-colors flex items-center gap-1.5 [&>*]:pointer-events-none"
              >
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
