import React from 'react';
import { useLenisSmoothScroll } from '@/hooks/useLenisSmoothScroll';
import { CosmicBackground } from '@/components/layout/CosmicBackground';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Hero } from '@/components/sections/Hero';
import { Skills } from '@/components/sections/Skills';
import { FolderGrid } from '@/components/sections/FolderGrid';
import { Experience } from '@/components/sections/Experience';
import { ProjectsPortal } from '@/components/sections/ProjectsPortal';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';

export const App: React.FC = () => {
  // Initialize Lenis smooth scroll synced with GSAP
  useLenisSmoothScroll();

  return (
    <div className="relative min-h-[100svh] text-foreground font-sans selection:bg-[#111111]/15 selection:text-[#111111]">
      {/* Elastic / Magnetic Custom Cursor (Hidden on touch devices) */}
      <CustomCursor />

      {/* Subtle Cream Ambient Particle & Dot Texture Backdrop */}
      <CosmicBackground />

      {/* Global Scroll Progress Bar & Right-Edge Section Tracker */}
      <ScrollProgress />

      {/* Minimal Top Header with Centered Dock */}
      <Navbar />

      {/* Main Single-Page Content Stream */}
      <main className="relative z-10 overflow-hidden">
        <Hero />
        <Skills />
        <FolderGrid />
        <Experience />
        <ProjectsPortal />
        <Projects />
        <Contact />
      </main>

      {/* Minimal Craft Footer */}
      <Footer />
    </div>
  );
};

export default App;
