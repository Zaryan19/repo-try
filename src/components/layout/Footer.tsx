import React from 'react';
import { PERSONAL_CONFIG } from '@/data/config';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[#E2DDD2] bg-background/80 backdrop-blur-md py-10 text-xs text-muted-foreground select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
        {/* Left: Brand & Copyright */}
        <div className="flex items-center gap-2 font-display font-bold text-foreground">
          <span>✦ {PERSONAL_CONFIG.name}</span>
          <span className="text-muted-foreground font-mono font-normal">
            © {new Date().getFullYear()}
          </span>
        </div>

        {/* Right: Back to Top */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="cursor-can-hover px-3 py-1.5 rounded-lg bg-surface border border-border hover:border-border-hover text-foreground flex items-center gap-1.5 font-mono text-[11px] transition-colors [&>*]:pointer-events-none"
        >
          <span className="pointer-events-none">TOP</span>
          <ArrowUp className="w-3 h-3 pointer-events-none" />
        </button>
      </div>
    </footer>
  );
};
