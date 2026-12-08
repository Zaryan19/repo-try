import React from 'react';
import type { Project } from '@/data/projects';
import { Terminal, ShieldCheck, Activity, Cpu, Layers, ExternalLink } from 'lucide-react';

interface MockupViewProps {
  project: Project;
  className?: string;
  isInteractive?: boolean;
}

export const MockupView: React.FC<MockupViewProps> = ({ project, className = '' }) => {
  return (
    <div 
      className={`w-full bg-[#090a0f] text-zinc-100 flex flex-col font-sans select-none border border-zinc-800/80 rounded-t-lg shadow-2xl overflow-hidden ${className}`}
      style={{ minHeight: '920px' }}
    >
      {/* Browser / OS Mockup Chrome Bar */}
      <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-2.5 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="text-[11px] font-mono text-zinc-400 ml-2 truncate max-w-[150px] md:max-w-[220px]">
            https://{project.id}.anon.network
          </span>
        </div>
        <div className="flex items-center gap-3">
          <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
        </div>
      </div>

      {/* Hero Mockup Section */}
      <div className="p-6 md:p-8 border-b border-zinc-800/60 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${project.accentHex}cc 0%, #111111 100%)` }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/60 pointer-events-none" />
        
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 border border-white/10 text-[11px] font-medium text-zinc-200 mb-4 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.accentHex }} />
            {project.mockupTheme.badge}
          </div>

          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white mb-2 leading-tight">
            {project.mockupTheme.heroHeadline}
          </h2>

          <p className="text-xs md:text-sm text-zinc-300 leading-relaxed mb-6">
            {project.mockupTheme.subtext}
          </p>

          <div className="flex items-center gap-3">
            <div 
              className="px-3.5 py-1.5 rounded-md text-xs font-semibold text-black shadow-md flex items-center gap-1.5"
              style={{ backgroundColor: project.accentHex }}
            >
              Launch Console →
            </div>
            <div className="px-3.5 py-1.5 rounded-md text-xs font-medium text-zinc-300 bg-white/10 border border-white/15 backdrop-blur-md">
              View API Spec
            </div>
          </div>
        </div>

        {/* Live Mini Chart Visualizer inside Hero Mockup */}
        <div className="mt-6 p-4 rounded-xl bg-black/50 border border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-mono">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" style={{ color: project.accentHex }} /> Real-Time Telemetry Throughput
            </span>
            <span className="text-emerald-400">99.99% stable</span>
          </div>
          <div className="h-16 w-full flex items-end gap-1.5 pt-2">
            {[45, 60, 52, 78, 65, 92, 85, 70, 95, 88, 100, 94, 82, 89, 96, 75, 90, 85, 98, 92].map((height, i) => (
              <div 
                key={i} 
                className="flex-1 rounded-t transition-all duration-300 opacity-80"
                style={{ 
                  height: `${height}%`, 
                  backgroundColor: i % 2 === 0 ? project.accentHex : '#38bdf8' 
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Middle Mockup Section: Architecture & Telemetry Grid */}
      <div className="p-6 md:p-8 space-y-6 flex-1 bg-zinc-950/60">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.mockupTheme.sections.map((sec, idx) => (
            <div 
              key={idx} 
              className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200 mb-3 font-mono">
                {idx === 0 && <Cpu className="w-4 h-4 text-indigo-400" />}
                {idx === 1 && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
                {idx === 2 && <Layers className="w-4 h-4 text-amber-400" />}
                {sec.title}
              </div>
              <ul className="space-y-2">
                {sec.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="text-xs text-zinc-400 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Interactive Terminal Snippet Mockup */}
          <div className="p-4 rounded-xl bg-black border border-zinc-800/90 font-mono text-xs text-zinc-300">
            <div className="flex items-center justify-between text-zinc-500 pb-2 mb-2 border-b border-zinc-800">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-zinc-400" /> core-worker.ts
              </span>
              <span>bun runtime</span>
            </div>
            <pre className="text-[11px] leading-relaxed text-zinc-400 overflow-x-hidden">
              <span className="text-purple-400">export async function</span> <span className="text-blue-400">dispatchCluster</span>() {'{'}<br/>
              &nbsp;&nbsp;<span className="text-zinc-500">// Zero-copy streaming dispatch</span><br/>
              &nbsp;&nbsp;<span className="text-purple-400">const</span> bus = <span className="text-amber-300">createChannel</span>();<br/>
              &nbsp;&nbsp;<span className="text-purple-400">await</span> bus.<span className="text-blue-300">synchronizeEdge</span>();<br/>
              &nbsp;&nbsp;<span className="text-emerald-400">return</span> bus.metrics;<br/>
              {'}'}
            </pre>
          </div>
        </div>

        {/* Bottom Feature Showcase Row in Mockup */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-900/80 to-zinc-950 border border-zinc-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-200">Production Benchmarks</span>
            <span className="text-[11px] font-mono text-zinc-400">P99: &lt;18ms</span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80">
              <div className="text-base md:text-lg font-bold text-white font-mono">{project.results[0]?.split(' ')[0] || "99.9%"}</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">Throughput</div>
            </div>
            <div className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80">
              <div className="text-base md:text-lg font-bold text-emerald-400 font-mono">0.00%</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">Error Rate</div>
            </div>
            <div className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80">
              <div className="text-base md:text-lg font-bold text-sky-400 font-mono">60 FPS</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">GPU Render</div>
            </div>
          </div>
        </div>
      </div>

      {/* Mockup Footer */}
      <div className="px-6 py-4 bg-black border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
        <span>© {project.year} {project.title}. All nodes verified.</span>
        <span className="text-zinc-400">Status: Operational</span>
      </div>
    </div>
  );
};
