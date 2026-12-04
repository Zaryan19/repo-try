import React, { useRef, useState } from 'react';
import { Home, Code2, Briefcase, FolderGit2, Send } from 'lucide-react';

interface DockItem {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

export const Dock: React.FC = () => {
  const [mouseX, setMouseX] = useState<number | null>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems: DockItem[] = [
    { label: 'Home', icon: <Home className="w-3.5 h-3.5 md:w-4 md:h-4" />, onClick: () => scrollTo('home') },
    { label: 'Skills', icon: <Code2 className="w-3.5 h-3.5 md:w-4 md:h-4" />, onClick: () => scrollTo('skills') },
    { label: 'Experience', icon: <Briefcase className="w-3.5 h-3.5 md:w-4 md:h-4" />, onClick: () => scrollTo('experience') },
    { label: 'Projects', icon: <FolderGit2 className="w-3.5 h-3.5 md:w-4 md:h-4" />, onClick: () => scrollTo('projects') },
    { label: 'Contact', icon: <Send className="w-3.5 h-3.5 md:w-4 md:h-4" />, onClick: () => scrollTo('contact') },
  ];

  return (
    <nav aria-label="Navigation dock" className="select-none">
      <div
        onMouseMove={(e) => setMouseX(e.clientX)}
        onMouseLeave={() => setMouseX(null)}
        className="flex items-center gap-1 md:gap-1.5 px-2.5 py-1 md:py-1.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-[#E2DDD2] shadow-[0_4px_20px_rgba(17,17,17,0.06)]"
      >
        {navItems.map((item, idx) => (
          <DockIconButton key={idx} item={item} mouseX={mouseX} />
        ))}
      </div>
    </nav>
  );
};

interface DockIconButtonProps {
  item: DockItem;
  mouseX: number | null;
}

const DockIconButton: React.FC<DockIconButtonProps> = ({ item, mouseX }) => {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Magic UI Proximity Magnification calculation
  let scale = 1;
  if (mouseX !== null && buttonRef.current) {
    const rect = buttonRef.current.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const distance = Math.abs(mouseX - center);
    const maxDistance = 90;

    if (distance < maxDistance) {
      const factor = (1 + Math.cos((distance / maxDistance) * Math.PI)) / 2;
      scale = 1 + factor * 0.2; // scales up to ~1.2x
    }
  }

  return (
    <div className="relative group">
      {/* Floating Tooltip below icon to prevent top viewport clipping */}
      <div
        className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#111111] border border-[#333333] text-[11px] font-mono text-[#F5F2EB] pointer-events-none transition-all duration-150 whitespace-nowrap shadow-xl z-50 ${
          isHovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-1 scale-95 pointer-events-none'
        }`}
      >
        {item.label}
      </div>

      <button
        ref={buttonRef}
        onClick={item.onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={item.label}
        className="cursor-can-hover w-8 h-8 md:w-8.5 md:h-8.5 rounded-xl flex items-center justify-center text-[#57534E] hover:text-[#111111] hover:bg-[#111111]/5 active:scale-90 transition-all duration-150 relative [&>*]:pointer-events-none"
        style={{
          transform: `scale(${scale})`,
          transition: mouseX === null ? 'transform 0.25s ease-out' : 'none',
        }}
      >
        <span className="pointer-events-none">{item.icon}</span>
      </button>
    </div>
  );
};
