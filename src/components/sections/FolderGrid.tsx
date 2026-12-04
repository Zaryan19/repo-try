import React, { useRef, useState } from 'react';
import { FolderCard } from '@/components/ui/FolderCard';
import { FOLDERS } from '@/data/folderData';

// ─── Tab IDs match folder IDs ─────────────────────────────────────────────────
const TABS = FOLDERS.map((f) => ({ id: f.id, label: f.title }));

export const FolderGrid: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(FOLDERS[0].id);
  const galleryRef = useRef<HTMLDivElement>(null);

  // Called when a folder card is clicked
  const handleFolderSelect = (id: string) => {
    setActiveTab(id);
    galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeFolder = FOLDERS.find((f) => f.id === activeTab)!;

  return (
    <section id="archive" className="py-24 md:py-36 relative z-10 border-t border-[#E2DDD2]">
      {/* ── Folder Grid ───────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-16">
        {/* Section heading */}
        <div className="mb-12">
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-foreground">
            Browse My Work
          </h2>
        </div>

        {/* 3-column folder grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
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

        {/* Content placeholder grid */}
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
      </div>
    </section>
  );
};
