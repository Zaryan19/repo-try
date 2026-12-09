import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FolderCard } from '@/components/ui/FolderCard';
import { FOLDERS } from '@/data/folderData';
import { PROJECTS_DATA, type Project } from '@/data/projects';
import { MockupView } from '@/components/ui/MockupView';
import { ProjectModal } from '@/components/sections/ProjectModal';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

// ─── Tab IDs match folder IDs ─────────────────────────────────────────────────
const TABS = FOLDERS.map((f) => ({ id: f.id, label: f.title }));

export const FolderGrid: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(FOLDERS[0].id);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const [certZoom, setCertZoom] = useState<number>(1);
  const galleryRef = useRef<HTMLDivElement>(null);

  const openCert = (src: string) => {
    setCertZoom(1);
    setSelectedCert(src);
  };

  const closeCert = () => {
    setSelectedCert(null);
    setCertZoom(1);
  };

  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCert) {
        closeCert();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  // Called when a folder card is clicked
  const handleFolderSelect = (id: string) => {
    setActiveTab(id);
    galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeFolder = FOLDERS.find((f) => f.id === activeTab)!;

  return (
    <section id="projects" className="py-24 md:py-36 relative z-10 border-t border-[#E2DDD2]">
      {/* ── Folder Grid ───────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-16">
        {/* Section heading */}
        <div className="mb-12">
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-foreground">
            Browse My Work
          </h2>
        </div>

        {/* 2-column folder grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
          {FOLDERS.map((folder) => (
            <FolderCard
              key={folder.id}
              folder={folder}
              onSelect={handleFolderSelect}
            />
          ))}
        </div>
      </div>

      {/* ── Archive / Gallery section ─────────────────────────────────────── */}
      <div
        ref={galleryRef}
        className="max-w-7xl mx-auto px-6 md:px-12 pt-8"
        style={{ scrollMarginTop: '96px' }}
      >
        {/* Tab bar */}
        <div
          className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl mb-10 w-fit bg-white border border-[#E2DDD2] shadow-sm"
          role="tablist"
        >
          {TABS.map((tab) => {
            const active = tab.id === activeTab;
            const folder = FOLDERS.find((f) => f.id === tab.id)!;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-can-hover relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 [&>*]:pointer-events-none ${
                  active
                    ? 'bg-[#111111] text-[#F5F2EB] font-semibold shadow-sm'
                    : 'text-[#57534E] hover:text-[#111111]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className="ml-2 text-[11px] font-mono font-semibold tabular-nums"
                  style={{ color: active ? '#F5F2EB' : folder.accent }}
                >
                  {folder.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content grid: Projects get full auto-scrolling interactive cards; others get 16:10 gallery */}
        {/* Content grid: Projects get full auto-scrolling interactive cards; others get 16:10 gallery */}
        {activeTab === 'projects' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS_DATA.map((project) => (
              <AutoScrollProjectCard
                key={project.id}
                project={project}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(activeFolder.galleryImages ?? activeFolder.images).map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => openCert(src)}
                aria-label={`View ${activeFolder.title} ${i + 1}`}
                className="cursor-can-hover group rounded-2xl overflow-hidden bg-white border border-[#E2DDD2] hover:border-[#111111]/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left [&>*]:pointer-events-none"
                style={{ aspectRatio: '16/10' }}
              >
                <img
                  src={src}
                  alt={`${activeFolder.title} ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-contain bg-[#FAF8F4] p-1.5 group-hover:scale-[1.02] transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Certificate Lightbox Modal with Zoom In / Zoom Out (Portaled to body to escape section z-10 stacking context) */}
      {selectedCert &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            data-lenis-prevent
            onClick={closeCert}
            className="fixed inset-0 z-[60] flex items-center justify-center pt-20 sm:pt-24 pb-6 px-4 sm:px-8 bg-[#111111]/75 backdrop-blur-sm overscroll-contain"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#F5F2EB] border border-[#E2DDD2] rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col gap-3"
            >
              {/* Top Controls: Zoom Out, Percentage, Zoom In, Reset, Close */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCertZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                    disabled={certZoom <= 1}
                    aria-label="Zoom out certificate"
                    className="cursor-can-hover w-8 h-8 rounded-xl bg-white border border-[#E2DDD2] flex items-center justify-center text-[#111111] disabled:opacity-40 transition-colors [&>*]:pointer-events-none"
                  >
                    <ZoomOut className="w-4 h-4 pointer-events-none" />
                  </button>
                  <span className="text-xs font-mono text-[#111111] px-2 tabular-nums min-w-[52px] text-center">
                    {Math.round(certZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setCertZoom((z) => Math.min(3, Number((z + 0.5).toFixed(2))))}
                    disabled={certZoom >= 3}
                    aria-label="Zoom in certificate"
                    className="cursor-can-hover w-8 h-8 rounded-xl bg-white border border-[#E2DDD2] flex items-center justify-center text-[#111111] disabled:opacity-40 transition-colors [&>*]:pointer-events-none"
                  >
                    <ZoomIn className="w-4 h-4 pointer-events-none" />
                  </button>
                  {certZoom > 1 && (
                    <button
                      type="button"
                      onClick={() => setCertZoom(1)}
                      aria-label="Reset zoom"
                      className="cursor-can-hover w-8 h-8 rounded-xl bg-white border border-[#E2DDD2] flex items-center justify-center text-[#57534E] hover:text-[#111111] transition-colors [&>*]:pointer-events-none"
                    >
                      <RotateCcw className="w-3.5 h-3.5 pointer-events-none" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeCert}
                  aria-label="Close certificate preview"
                  className="cursor-can-hover w-8 h-8 rounded-xl bg-[#111111] text-[#F5F2EB] flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity [&>*]:pointer-events-none"
                >
                  <X className="w-4 h-4 pointer-events-none" />
                </button>
              </div>

              {/* Scrollable Zoom Viewport */}
              <div
                data-lenis-prevent
                className="w-full h-[68vh] overflow-auto rounded-2xl border border-[#E2DDD2] bg-[#FAF8F4] p-3 overscroll-contain"
              >
                <div
                  className={certZoom === 1 ? 'w-full h-full flex items-center justify-center' : ''}
                  style={certZoom > 1 ? { width: `${certZoom * 100}%` } : undefined}
                >
                  <img
                    src={selectedCert}
                    alt="Certificate preview"
                    className={
                      certZoom === 1
                        ? 'max-w-full max-h-full object-contain rounded-xl'
                        : 'w-full h-auto block rounded-xl'
                    }
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

interface AutoScrollProjectCardProps {
  project: Project;
  onSelect: () => void;
}

const AutoScrollProjectCard: React.FC<AutoScrollProjectCardProps> = ({ project, onSelect }) => {
  const [scrollOffset, setScrollOffset] = useState(0);
  const [imgError, setImgError] = useState(false);
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (viewportRef.current && contentRef.current) {
      const diff = contentRef.current.scrollHeight - viewportRef.current.clientHeight;
      setScrollOffset(diff > 4 ? diff : 0);
    }
  };

  const handleMouseLeave = () => {
    setScrollOffset(0);
  };

  const visibleTech = project.languagesAndFrameworks.slice(0, 4);
  const extraCount =
    project.languagesAndFrameworks.length + project.toolsAndInfra.length - visibleTech.length;

  return (
    <div
      onClick={onSelect}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      role="button"
      tabIndex={0}
      className="group flex flex-col rounded-3xl bg-white border border-[#E2DDD2] hover:border-[#111111]/25 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 cursor-pointer text-left"
    >
      {/* Top Viewport: Fixed-aspect-ratio Hover Auto-Scroll Preview (only scrolls if image is taller than viewport) */}
      <div
        ref={viewportRef}
        className="relative w-full aspect-[16/11] overflow-hidden bg-zinc-950 select-none"
      >
        <div
          ref={contentRef}
          className="w-full absolute top-0 left-0"
          style={{
            transform: scrollOffset > 0 ? `translateY(-${scrollOffset}px)` : 'translateY(0px)',
            transition:
              scrollOffset > 0
                ? 'transform 10s linear'
                : 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'transform',
          }}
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
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none" />
      </div>

      {/* Tier 1 Card Body: Strictly Header Row, 1-Line Hook, and Core Tech Pills */}
      <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-2">
          {/* 1. Header Row: Category • Year stacked above Title */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-mono text-[#57534E]">
              {project.category} • {project.year}
            </span>
            <h3 className="text-lg font-bold text-[#111111] leading-snug line-clamp-2">
              {project.title}
            </h3>
          </div>

          {/* 2. 1-Line Hook */}
          <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed line-clamp-2">
            {project.hook}
          </p>
        </div>

        {/* 3. Core Tech Pills (Max 4) + +N badge */}
        <div className="pt-3 border-t border-[#E2DDD2] flex flex-wrap items-center gap-1.5">
          {visibleTech.map((tech, i) => (
            <span
              key={i}
              className="px-2.5 py-0.5 rounded-md bg-[#F5F2EB] text-[#111111] border border-[#111111]/10 text-[10px] font-mono"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-[#F5F2EB] text-[#57534E] border border-[#111111]/10 text-[10px] font-mono">
              +{extraCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
