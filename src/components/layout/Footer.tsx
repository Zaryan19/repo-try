import React from 'react';
import { PERSONAL_CONFIG } from '@/data/config';
import { ArrowUp, Github, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-border bg-background/80 backdrop-blur-md py-12 pb-28 md:pb-16 text-xs text-muted-foreground select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2 font-display font-bold text-foreground">
            <span>✦ {PERSONAL_CONFIG.name}</span>
            <span className="text-muted-foreground font-mono font-normal">
              © {new Date().getFullYear()}
            </span>
          </div>
          <p className="text-[11px] text-subtle-foreground text-center md:text-left">
            Crafted with zero-slop engineering, 60fps physics, and accessible motion.
          </p>
        </div>

        {/* Right: Quick Links & Back to Top */}
        <div className="flex items-center gap-6">
          <a
            href={PERSONAL_CONFIG.socials.github}
            target="_blank"
            rel="noreferrer"
            className="cursor-can-hover hover:text-foreground transition-colors flex items-center gap-1.5 [&>*]:pointer-events-none"
          >
            <Github className="w-3.5 h-3.5 pointer-events-none" />
            <span className="pointer-events-none">GitHub</span>
          </a>

          <a
            href={PERSONAL_CONFIG.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="cursor-can-hover hover:text-foreground transition-colors flex items-center gap-1.5 [&>*]:pointer-events-none"
          >
            <Linkedin className="w-3.5 h-3.5 pointer-events-none" />
            <span className="pointer-events-none">LinkedIn</span>
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="cursor-can-hover px-3 py-1.5 rounded-lg bg-surface border border-border hover:border-border-hover text-foreground flex items-center gap-1.5 font-mono text-[11px] transition-colors [&>*]:pointer-events-none"
          >
            <span className="pointer-events-none">TOP</span>
            <ArrowUp className="w-3 h-3 pointer-events-none" />
          </button>
        </div>
      </div>
    </footer>
  );
};
