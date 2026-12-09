import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/data/projects';
import { MockupView } from '@/components/ui/MockupView';
import { X, CheckCircle2, Layers, Cpu } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [imgError, setImgError] = useState(false);

  // Reset image error state when switching projects
  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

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

  // Lock body & html scroll when open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [project]);

  if (!project || typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      <div
        data-lenis-prevent
        className="fixed inset-0 z-[60] flex items-center justify-center pt-20 sm:pt-24 pb-6 px-4 sm:px-6 md:px-10 overscroll-contain"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#111111]/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl max-h-[calc(100vh-7.5rem)] bg-[#F5F2EB] border border-[#E2DDD2] rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10"
        >
          {/* 1. Modal Header */}
          <div className="flex items-start justify-between gap-4 px-6 sm:px-8 py-5 border-b border-[#E2DDD2] bg-white sticky top-0 z-20">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#57534E]">
                <span>{project.category} • {project.year}</span>
                {project.role && (
                  <>
                    <span>—</span>
                    <span>Role: {project.role}</span>
                  </>
                )}
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#111111] tracking-tight">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                {project.hook}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="cursor-can-hover p-2.5 rounded-xl bg-[#F5F2EB] border border-[#E2DDD2] hover:border-[#111111]/30 text-[#111111] transition-colors shrink-0 [&>*]:pointer-events-none"
            >
              <X className="w-4 h-4 pointer-events-none" />
            </button>
          </div>

          {/* Scrollable Content Body (data-lenis-prevent keeps background scroll locked) */}
          <div
            data-lenis-prevent
            className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8"
          >
            {/* 2. Scrollable Website Preview Banner */}
            <div>
              <div
                data-lenis-prevent
                className="h-[340px] sm:h-[420px] overflow-y-auto rounded-2xl border border-[#E2DDD2] bg-white shadow-inner"
              >
                {!imgError ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    onError={() => setImgError(true)}
                    className="w-full h-auto block"
                  />
                ) : (
                  <MockupView project={project} />
                )}
              </div>
            </div>

            {/* 3. Structured Case Study Sections */}
            <div className="space-y-6">
              {/* 01 / Overview & Problem */}
              <div className="p-6 rounded-2xl bg-white border border-[#E2DDD2] space-y-2.5">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C827A] block">
                  01 / Overview & Problem
                </span>
                <p className="text-sm sm:text-base text-[#111111] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* 02 / Solution & Architecture */}
              <div className="p-6 rounded-2xl bg-white border border-[#E2DDD2] space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C827A] block">
                  02 / Solution & Architecture
                </span>
                <ul className="space-y-2.5">
                  {project.solution.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#57534E] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 03 / Key Results & Impact */}
              <div className="p-6 rounded-2xl bg-[#111111] text-[#F5F2EB] space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#A8A29E] block">
                  03 / Key Results & Impact
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.results.map((res, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white/10 border border-white/10 text-xs sm:text-sm font-medium leading-relaxed"
                    >
                      {res}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Grouped Tech Stack & Tools */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white border border-[#E2DDD2] space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#111111]">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Core Stack & Concepts</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.languagesAndFrameworks.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#F5F2EB] border border-[#111111]/10 text-xs font-mono text-[#111111]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#E2DDD2] space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#111111]">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Tools & Infrastructure</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.toolsAndInfra.map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#F5F2EB] border border-[#111111]/10 text-xs font-mono text-[#57534E]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
