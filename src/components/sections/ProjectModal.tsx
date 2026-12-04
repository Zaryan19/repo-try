import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/data/projects';
import { MockupView } from '@/components/ui/MockupView';
import { X, ExternalLink, Github, Layers, Cpu, CheckCircle2 } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Esc key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-surface-elevated border border-border rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-surface/80 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: project.accentHex }} />
              <div>
                <h3 className="font-bold text-base md:text-lg text-foreground">
                  {project.title}
                </h3>
                <span className="text-[11px] font-mono text-muted-foreground">
                  {project.category} · {project.year}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Close project modal"
              className="cursor-can-hover p-2 rounded-xl bg-surface border border-border hover:border-border-hover text-muted-foreground hover:text-foreground transition-colors [&>*]:pointer-events-none"
            >
              <X className="w-4 h-4 pointer-events-none" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
            {/* Top Interactive Actions & Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-surface border border-border">
              <div className="flex items-center gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-can-hover px-4 py-2 rounded-xl bg-primary text-background font-semibold text-xs md:text-sm flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all [&>*]:pointer-events-none"
                >
                  <ExternalLink className="w-3.5 h-3.5 pointer-events-none" />
                  <span className="pointer-events-none">Launch Live Site</span>
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-can-hover px-4 py-2 rounded-xl bg-surface-elevated border border-border hover:border-border-hover text-foreground font-semibold text-xs md:text-sm flex items-center gap-2 active:scale-95 transition-all [&>*]:pointer-events-none"
                >
                  <Github className="w-3.5 h-3.5 pointer-events-none" />
                  <span className="pointer-events-none">Source Code</span>
                </a>
              </div>

              <div className="text-xs font-mono text-muted-foreground">
                <span className="text-emerald-400 font-semibold">{project.metrics}</span>
              </div>
            </div>

            {/* Overview & Deep Dive */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Architectural Overview
              </h4>
              <p className="text-sm md:text-base text-foreground leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Key Engineering Highlights */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Key Technical Highlights
              </h4>
              <div className="grid grid-cols-1 gap-2.5">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-surface border border-border text-xs md:text-sm text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-surface border border-border space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-indigo-400">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Frontend Engineering</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.frontendTech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-surface-elevated border border-border text-xs font-mono text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-surface border border-border space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Backend & Infrastructure</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.backendTech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-surface-elevated border border-border text-xs font-mono text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Full-Page Interactive Mockup Preview */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                <span>Interactive Page Mockup</span>
                <span className="text-[10px] text-zinc-500 font-normal">Scrollable Viewport</span>
              </h4>
              <div className="h-[460px] overflow-y-auto rounded-2xl border border-zinc-800 shadow-inner bg-zinc-950">
                <MockupView project={project} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
