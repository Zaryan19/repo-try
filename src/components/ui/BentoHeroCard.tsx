import React, { useState, useEffect, useRef } from 'react';
import { PERSONAL_CONFIG } from '@/data/config';
import { Terminal, Clock, Activity, Cpu, Code, Sparkles, CheckCircle2 } from 'lucide-react';

export const BentoHeroCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'status' | 'code' | 'specs'>('status');
  const [time, setTime] = useState<string>('');
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'America/Los_Angeles',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Subtle 3D tilt on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`);
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-no-custom-cursor="true"
      style={{
        transform: transformStyle,
        transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="w-full max-w-lg mx-auto rounded-3xl bg-white dark:bg-zinc-900 border border-[#E2DDD2] dark:border-zinc-800 shadow-[0_20px_50px_rgba(17,17,17,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden backdrop-blur-xl select-none"
    >
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2DDD2] dark:border-zinc-800 bg-[#F5F2EB]/50 dark:bg-zinc-950/90">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="text-xs font-mono text-[#57534E] dark:text-zinc-400 ml-2 font-medium">anon-kernel :: interactive</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white dark:bg-zinc-800/60 border border-[#E2DDD2] dark:border-transparent text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
          <Activity className="w-3 h-3 animate-pulse" /> 60 FPS
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 px-5 pt-3 border-b border-[#E2DDD2] dark:border-zinc-800/80 bg-white dark:bg-zinc-950/40 text-xs font-mono">
        <button
          onClick={() => setActiveTab('status')}
          className={`pb-2.5 px-2 font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
            activeTab === 'status'
              ? 'border-[#111111] dark:border-white text-[#111111] dark:text-white font-semibold'
              : 'border-transparent text-[#57534E] dark:text-zinc-400 hover:text-[#111111] dark:hover:text-zinc-200'
          }`}
        >
          <Activity className="w-3.5 h-3.5" /> telemetry
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`pb-2.5 px-2 font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
            activeTab === 'code'
              ? 'border-[#111111] dark:border-white text-[#111111] dark:text-white font-semibold'
              : 'border-transparent text-[#57534E] dark:text-zinc-400 hover:text-[#111111] dark:hover:text-zinc-200'
          }`}
        >
          <Code className="w-3.5 h-3.5" /> stack.json
        </button>
        <button
          onClick={() => setActiveTab('specs')}
          className={`pb-2.5 px-2 font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
            activeTab === 'specs'
              ? 'border-[#111111] dark:border-white text-[#111111] dark:text-white font-semibold'
              : 'border-transparent text-[#57534E] dark:text-zinc-400 hover:text-[#111111] dark:hover:text-zinc-200'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" /> metrics
        </button>
      </div>

      {/* Content Area */}
      <div className="p-5 md:p-6 min-h-[260px] flex flex-col justify-between font-mono text-xs bg-white dark:bg-zinc-900">
        {activeTab === 'status' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F5F2EB]/60 dark:bg-zinc-900/60 border border-[#E2DDD2] dark:border-zinc-800">
              <div className="flex items-center gap-2 text-[#57534E] dark:text-zinc-300">
                <Clock className="w-4 h-4 text-[#111111] dark:text-indigo-400" />
                <span>San Francisco, CA</span>
              </div>
              <span className="font-bold text-[#111111] dark:text-white text-sm">{time || '12:00:00 PM'}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#F5F2EB]/60 dark:bg-zinc-900/60 border border-[#E2DDD2] dark:border-zinc-800">
                <div className="text-[10px] text-[#57534E] dark:text-zinc-400 uppercase tracking-wider mb-1 font-medium">Availability</div>
                <div className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Ready to build
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#F5F2EB]/60 dark:bg-zinc-900/60 border border-[#E2DDD2] dark:border-zinc-800">
                <div className="text-[10px] text-[#57534E] dark:text-zinc-400 uppercase tracking-wider mb-1 font-medium">Engineering Track</div>
                <div className="font-semibold text-[#111111] dark:text-zinc-100">{PERSONAL_CONFIG.bentoStats.experienceYears}</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F5F2EB] dark:bg-zinc-950 border border-[#E2DDD2] dark:border-zinc-800">
              <div className="text-[10px] text-[#111111] dark:text-zinc-300 uppercase tracking-wider mb-1 flex items-center gap-1 font-bold">
                <Sparkles className="w-3 h-3 text-[#111111] dark:text-indigo-400" /> Primary Focus
              </div>
              <p className="text-[#57534E] dark:text-zinc-300 font-sans text-xs leading-relaxed">
                {PERSONAL_CONFIG.bentoStats.currentFocus}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="p-3.5 rounded-xl bg-[#111111] border border-zinc-800 leading-relaxed text-[#F5F2EB] font-mono text-[11px] overflow-hidden shadow-inner">
            <span className="text-zinc-500">// Preferred production ecosystem</span><br/>
            {'{'}<br/>
            &nbsp;&nbsp;<span className="text-zinc-400">"frontend"</span>: [<span className="text-[#F5F2EB]">"React 19"</span>, <span className="text-[#F5F2EB]">"Tailwind"</span>, <span className="text-[#F5F2EB]">"GSAP"</span>],<br/>
            &nbsp;&nbsp;<span className="text-zinc-400">"backend"</span>: [<span className="text-[#F5F2EB]">"Node.js"</span>, <span className="text-[#F5F2EB]">"Go"</span>, <span className="text-[#F5F2EB]">"Cloudflare"</span>],<br/>
            &nbsp;&nbsp;<span className="text-zinc-400">"database"</span>: [<span className="text-[#F5F2EB]">"PostgreSQL"</span>, <span className="text-[#F5F2EB]">"Redis"</span>],<br/>
            &nbsp;&nbsp;<span className="text-zinc-400">"discipline"</span>: <span className="text-emerald-400">"Zero-Slop 60FPS"</span><br/>
            {'}'}
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="space-y-2.5">
            {PERSONAL_CONFIG.metrics.map((m, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-[#F5F2EB]/60 dark:bg-zinc-900/50 border border-[#E2DDD2] dark:border-zinc-800">
                <span className="text-[#57534E] dark:text-zinc-400 text-xs">{m.label}</span>
                <span className="font-bold text-[#111111] dark:text-white text-xs">{m.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Card Footer prompt */}
        <div className="pt-3 border-t border-[#E2DDD2] dark:border-zinc-800/80 flex items-center justify-between text-[10px] text-[#57534E] dark:text-zinc-400">
          <span className="flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-[#111111] dark:text-indigo-400" />
            <span>Interactive Terminal Card</span>
          </span>
          <span>Hover to 3D tilt</span>
        </div>
      </div>
    </div>
  );
};
