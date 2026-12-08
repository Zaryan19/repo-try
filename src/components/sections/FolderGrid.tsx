import React, { useRef, useState } from 'react';
import { FolderCard } from '@/components/ui/FolderCard';
import { FOLDERS } from '@/data/folderData';
import { PROJECTS_DATA, type Project } from '@/data/projects';
import { MockupView } from '@/components/ui/MockupView';
import { ProjectModal } from '@/components/sections/ProjectModal';

// ─── Tab IDs match folder IDs ─────────────────────────────────────────────────
const TABS = FOLDERS.map((f) => ({ id: f.id, label: f.title }));

export const FolderGrid: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(FOLDERS[0].id);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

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
            {Array.from({ length: activeFolder.count }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden bg-white border border-[#E2DDD2] shadow-sm hover:shadow-md transition-shadow"
                style={{ aspectRatio: '16/10' }}
              >
                <img
                  src={`https://placehold.co/400x250/E8E3D9/111111?text=${encodeURIComponent(
                    `${activeFolder.title} ${i + 1}`
                  )}`}
                  alt={`${activeFolder.title} item ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

interface AutoScrollProjectCardProps {
  project: Project;
  onSelect: () => void;
}

const AutoScrollProjectCard: React.FC<AutoScrollProjectCardProps> = ({ project, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const visibleTech = project.languagesAndFrameworks.slice(0, 4);
  const extraCount =
    project.languagesAndFrameworks.length + project.toolsAndInfra.length - visibleTech.length;

  return (
    <div
      onClick={onSelect}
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
      {/* Top Viewport: Fixed-aspect-ratio Hover Auto-Scroll Preview (10s constant linear scroll) */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full aspect-[16/11] overflow-hidden bg-zinc-950 select-none"
      >
        <div
          className="w-full absolute top-0 left-0"
          style={{
            transform: isHovered ? 'translateY(calc(-100% + 280px))' : 'translateY(0%)',
            transition: isHovered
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
          {/* 1. Header Row: Title + Category • Year */}
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-bold text-[#111111] truncate">
              {project.title}
            </h3>
            <span className="text-[11px] font-mono text-[#57534E] shrink-0">
              {project.category} • {project.year}
            </span>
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
