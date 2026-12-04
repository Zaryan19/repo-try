import React, { useState, useEffect } from 'react';
import { PERSONAL_CONFIG } from '@/data/config';
import { Dock } from '@/components/layout/Dock';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none ${
        isScrolled
          ? 'py-3 bg-[#F5F2EB]/80 backdrop-blur-xl border-b border-[#E2DDD2] shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between relative">
        {/* Brand Logo: Plain brand text on top-left */}
        <button
          onClick={scrollToTop}
          className="cursor-can-hover pointer-events-auto flex items-center text-left focus:outline-none [&>*]:pointer-events-none"
        >
          <span className="font-display font-extrabold text-base md:text-lg tracking-tight text-[#111111] transition-colors hover:text-[#57534E] pointer-events-none">
            {PERSONAL_CONFIG.name}
          </span>
        </button>

        {/* Centered Minimal Navigation Dock: Cleanly centered in the fixed header */}
        <div className="pointer-events-auto absolute left-1/2 -translate-x-1/2">
          <Dock />
        </div>

        {/* Right side spacer to keep balanced grid alignment */}
        <div className="w-16 hidden sm:block pointer-events-none" />
      </div>
    </header>
  );
};
