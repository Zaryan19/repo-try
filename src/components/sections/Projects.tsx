import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS_DATA, type Project } from '@/data/projects';
import { MockupView } from '@/components/ui/MockupView';
import { ProjectModal } from '@/components/sections/ProjectModal';
import { FolderGit2, ArrowUpRight } from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', ...Array.from(new Set(PROJECTS_DATA.map((p) => p.category)))];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 md:py-36 relative z-10 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-muted-foreground mb-4">
              <FolderGit2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Selected Portfolio Works</span>
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-foreground">
              Projects
            </h2>
          </div>
          <p className="text-sm md:text-base text-muted-foreground max-w-md">
            Production-grade systems, high-framerate interactive experiments, and open-source tooling. Hover any card for auto-scroll preview.
          </p>
        </div>

        {/* Category Filter Pills with animated layoutId indicator */}
        <div className="flex flex-wrap items-center gap-2 mb-12 pb-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`cursor-can-hover relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors [&>*]:pointer-events-none ${
                  isActive ? 'text-background font-semibold' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFilterIndicator"
                    className="absolute inset-0 bg-foreground rounded-xl shadow-md -z-10 pointer-events-none"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  onSelect: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col rounded-3xl bg-surface border border-border/80 hover:border-border-hover transition-all duration-300 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5"
    >
      {/* 
        CRITICAL MUST-HAVE FEATURE: Hover Auto-Scroll Preview
        Fixed aspect ratio viewport with overflow: hidden.
        On hover, the tall mockup smoothly translates vertically from top to bottom (3.8s ease-in-out),
        and glides back to top on mouse leave.
      */}
      <div
        onClick={onSelect}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="cursor-can-hover relative w-full aspect-[16/11] overflow-hidden bg-zinc-950 cursor-pointer select-none [&>*]:pointer-events-none"
      >
        {/* Animated tall preview mockup container */}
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
          <MockupView project={project} />
        </div>

        {/* Bottom subtle gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-surface via-surface/40 to-transparent pointer-events-none" />
      </div>

      {/* Card Content & Footer */}
      <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              {project.category} · {project.year}
            </span>
          </div>

          <h3
            onClick={onSelect}
            className="cursor-can-hover text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-colors cursor-pointer flex items-center justify-between [&>*]:pointer-events-none"
          >
            <span className="pointer-events-none">{project.title}</span>
            <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all pointer-events-none" />
          </h3>

          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-2 line-clamp-2">
            {project.hook}
          </p>
        </div>

        {/* Tech Stack Pills & Action Button */}
        <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.languagesAndFrameworks.slice(0, 4).map((tech, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md bg-surface-elevated border border-border text-[10px] font-mono text-muted-foreground"
              >
                {tech}
              </span>
            ))}
            {project.languagesAndFrameworks.length + project.toolsAndInfra.length > 4 && (
              <span className="px-1.5 py-0.5 rounded-md bg-surface-elevated text-[10px] font-mono text-subtle-foreground">
                +{project.languagesAndFrameworks.length + project.toolsAndInfra.length - 4}
              </span>
            )}
          </div>

          <button
            onClick={onSelect}
            className="cursor-can-hover text-xs font-semibold text-primary hover:underline underline-offset-4 shrink-0 [&>*]:pointer-events-none"
          >
            <span>Details →</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
