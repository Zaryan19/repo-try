export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full Stack' | 'Web3 / AI' | 'Creative / 3D' | 'Systems';
  summary: string;
  description: string;
  highlights: string[];
  frontendTech: string[];
  backendTech: string[];
  metrics: string;
  year: string;
  liveUrl: string;
  githubUrl: string;
  color: string;
  gradient: string;
  accentHex: string;
  mockupTheme: {
    badge: string;
    heroHeadline: string;
    subtext: string;
    sections: {
      title: string;
      items: string[];
    }[];
  };
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "aether-os",
    title: "AetherOS Cloud Workspace",
    subtitle: "Autonomous Cloud Operating System & AI Agent Hub",
    category: "Web3 / AI",
    summary: "A spatial browser-based cloud OS orchestrating multi-agent LLM workflows with sub-10ms UI reactivity.",
    description: "AetherOS re-imagines productivity by running a virtual desktop environment directly in the browser. It features a window management subsystem, streaming LLM agent dispatching, and sandboxed code execution with collaborative multi-user state synchronization.",
    highlights: [
      "Custom virtual window manager with docking, tiling, and smooth spring-snapping physics.",
      "Zero-latency streaming token renderer with syntax highlighting and live execution sandboxes.",
      "GPU-accelerated window compositing maintaining 60fps under intensive agent workloads."
    ],
    frontendTech: ["React 19", "TypeScript", "Tailwind CSS", "GSAP", "Zustand"],
    backendTech: ["Node.js", "WebSockets", "Docker", "Redis", "Cloudflare Workers"],
    metrics: "45k+ Active Sandboxes · <12ms p95 Event Latency",
    year: "2026",
    liveUrl: "https://example.com/aether",
    githubUrl: "https://github.com/example/aether-os",
    color: "from-blue-600/20 via-indigo-500/20 to-purple-600/20",
    gradient: "linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)",
    accentHex: "#6366f1",
    mockupTheme: {
      badge: "AetherOS v2.4 · Multi-Agent Runtime",
      heroHeadline: "Next-Generation Spatial Computing For Autonomous Agents",
      subtext: "Orchestrate complex cloud pipelines with sandboxed execution, real-time code sandboxes, and spatial multitasking.",
      sections: [
        {
          title: "Multi-Agent Cluster",
          items: ["Agent #1: Code Synthesis (Running)", "Agent #2: Differential Security Audit (Idle)", "Agent #3: Playwright End-to-End Suite (Active)"]
        },
        {
          title: "System Performance Telemetry",
          items: ["FPS: 60.0 (GPU Compositor)", "Memory: 142MB / 4GB Virtual Sandbox", "Network In/Out: 4.8MB/s / 12.1MB/s"]
        },
        {
          title: "Sandboxed Terminal Output",
          items: ["$ aether run pipeline.spec.ts --watch", "✓ 48 test suites passed in 1.4s", "✓ Live port mapped to 0.0.0.0:4173"]
        }
      ]
    }
  },
  {
    id: "chronos-edge",
    title: "Chronos Distributed Stream",
    subtitle: "High-Frequency Real-Time Telemetry & Event Engine",
    category: "Systems",
    summary: "Distributed event streaming platform processing millions of telemetry packets per second with live visual topology.",
    description: "Chronos Edge delivers ultra-reliable message brokering and live visual analytics for IoT fleets and distributed clusters. Built with zero garbage-collection jitter in mind, paired with an interactive Canvas-driven telemetry dashboard.",
    highlights: [
      "Sub-millisecond packet ingest engine with zero-copy ring buffers and backpressure management.",
      "Canvas-driven node graph renderer capable of visualizing 10,000 active cluster links at 60fps.",
      "Automatic failover and partition-healing protocols tested under aggressive network degradation."
    ],
    frontendTech: ["React 19", "Canvas 2D", "WebSockets", "Tailwind CSS", "TypeScript"],
    backendTech: ["Go (Golang)", "Kafka", "ClickHouse", "gRPC", "Docker"],
    metrics: "2.4M Events/Sec · 1.8ms Ingest Latency",
    year: "2025",
    liveUrl: "https://example.com/chronos",
    githubUrl: "https://github.com/example/chronos-edge",
    color: "from-emerald-600/20 via-teal-500/20 to-cyan-600/20",
    gradient: "linear-gradient(135deg, #064e3b 0%, #022c22 100%)",
    accentHex: "#10b981",
    mockupTheme: {
      badge: "Chronos Cluster v4.1 · 99.999% Uptime",
      heroHeadline: "Global Telemetry Processing at Planetary Scale",
      subtext: "Ingest, index, and visualize distributed sensor streams with sub-millisecond edge consensus.",
      sections: [
        {
          title: "Active Edge Ingestion Nodes",
          items: ["Node us-east-1: 820k msgs/sec (Healthy)", "Node eu-central: 650k msgs/sec (Healthy)", "Node ap-southeast: 940k msgs/sec (Healthy)"]
        },
        {
          title: "Consensus & Replication Health",
          items: ["Raft Consensus: Leader Node-01 Elect", "Replication Lag: 0.12ms across 5 regions", "Zero dropped packets in last 72 hours"]
        },
        {
          title: "Pipeline Analytics",
          items: ["P99 Query Time: 2.1ms", "Storage Compression Ratio: 14.2x (ZSTD)", "Active WebSocket Consumers: 18,420"]
        }
      ]
    }
  },
  {
    id: "krypton-studio",
    title: "Krypton Web Audio DAW",
    subtitle: "Browser-Native Algorithmic Sound Design & Synthesizer",
    category: "Creative / 3D",
    summary: "WebAudio API powered modular synthesizer and frequency analyzer with real-time waveform visualization.",
    description: "Krypton Studio brings professional sound design into modern browsers. Packed with dual wavetable oscillators, frequency modulation matrix, customizable filter chains, and interactive oscilloscope rendering.",
    highlights: [
      "Custom AudioWorklet nodes processing polyphonic synthesis in dedicated low-latency audio threads.",
      "60fps WebGL oscilloscope and spectrum analyzer rendering crisp audio visualizers.",
      "Full MIDI keyboard device support with touch velocity and pitch bend tracking."
    ],
    frontendTech: ["Web Audio API", "AudioWorklet", "TypeScript", "Canvas 2D", "Tailwind CSS"],
    backendTech: ["WebAssembly (Rust)", "Node.js", "IndexedDB", "Vercel Edge"],
    metrics: "4.1ms Audio Buffer Latency · 32 Polyphonic Voices",
    year: "2025",
    liveUrl: "https://example.com/krypton",
    githubUrl: "https://github.com/example/krypton-studio",
    color: "from-amber-600/20 via-orange-500/20 to-red-600/20",
    gradient: "linear-gradient(135deg, #78350f 0%, #451a03 100%)",
    accentHex: "#f59e0b",
    mockupTheme: {
      badge: "Krypton AudioWorklet Engine · 96kHz / 32-bit",
      heroHeadline: "Modular Algorithmic Synthesis Directly in Web Browsers",
      subtext: "Craft rich soundscapes, wavetable synthesis, and reactive visualizers with zero plugin installation.",
      sections: [
        {
          title: "Oscillator Matrix & LFO",
          items: ["OSC-1: Sawtooth Wave (Harmonic 2x)", "OSC-2: FM Modulated Square Wave (0.5x)", "LFO-1: Sine Pulse synced to 128 BPM"]
        },
        {
          title: "Analog Filter & Reverb Unit",
          items: ["Moog 24dB Low-Pass Filter (Cutoff 2.4kHz)", "Convolution Reverb: Abbey Hall Impulse", "Stereo Ping-Pong Delay: 3/16th Dotted"]
        },
        {
          title: "Audio Export & MIDI Routing",
          items: ["USB MIDI Connected: Arturia KeyStep 37", "Sample Rate: 96,000 Hz Lossless", "Direct FLAC / WAV Stems Export Ready"]
        }
      ]
    }
  },
  {
    id: "nexus-commerce",
    title: "Nexus Headless Engine",
    subtitle: "Sub-Second Global Commerce & Inventory Engine",
    category: "Full Stack",
    summary: "High-craft headless e-commerce experience with instantaneous page transitions and dynamic inventory locks.",
    description: "Built for top tier direct-to-consumer lifestyle brands, Nexus provides zero-lag shopping cart interactions, optimistic checkout pipelines, and international multi-currency settlement.",
    highlights: [
      "Optimistic UI state management ensuring instant feedback on add-to-cart and currency swaps.",
      "Micro-animations on product cards, quick-views, and cart drawers matching luxury brand guidelines.",
      "100/100 Core Web Vitals across all mobile and desktop simulated test suites."
    ],
    frontendTech: ["Next.js", "React 19", "Tailwind CSS", "Framer Motion", "TypeScript"],
    backendTech: ["Stripe API", "PostgreSQL", "Redis", "Cloudflare CDN", "GraphQL"],
    metrics: "0.28s Page Load · 14.8% Conversion Lift",
    year: "2026",
    liveUrl: "https://example.com/nexus",
    githubUrl: "https://github.com/example/nexus-commerce",
    color: "from-purple-600/20 via-pink-500/20 to-rose-600/20",
    gradient: "linear-gradient(135deg, #581c87 0%, #3b0764 100%)",
    accentHex: "#ec4899",
    mockupTheme: {
      badge: "Nexus Commerce v3.0 · Edge Storefront",
      heroHeadline: "Zero-Latency Global Shopping Experience",
      subtext: "Luxury consumer experience powered by edge caching, dynamic inventory sync, and one-tap checkout.",
      sections: [
        {
          title: "Product Collection Catalog",
          items: ["Item: Obsidian Minimalist Watch · $320", "Item: Titanium Ergonomic Keyboard · $450", "Item: Matte Ceramic Audio Monitors · $890"]
        },
        {
          title: "Global Inventory Synchronization",
          items: ["Warehouse Tokyo: 42 Units in stock", "Warehouse Berlin: 110 Units in stock", "Warehouse NYC: 85 Units in stock"]
        },
        {
          title: "Checkout & Conversion KPIs",
          items: ["Average Order Value (AOV): $412.50", "Cart Abandonment Rate: 18.2% (-34%)", "Stripe ApplePay / GooglePay: 1-Click Fast Checkout"]
        }
      ]
    }
  },
  {
    id: "prism-design-system",
    title: "Prism UI Motion System",
    subtitle: "Enterprise Accessible Component & Motion Tokens",
    category: "Creative / 3D",
    summary: "A production design system crafted for complex data surfaces with built-in accessibility and physics-based tokens.",
    description: "Prism delivers 85+ production-tested components with strict keyboard navigation, WCAG 2.2 AAA color compliance, and adaptive motion tokens that gracefully adjust between high-framerate screens and reduced-motion modes.",
    highlights: [
      "Zero-runtime CSS variables token architecture compatible with modern Tailwind and CSS-in-JS.",
      "Built-in automated axe-core accessibility auditing on every component variant.",
      "Interactive motion documentation playground showcasing spring physics and choreography."
    ],
    frontendTech: ["React 19", "Tailwind CSS", "TypeScript", "Radix UI", "GSAP"],
    backendTech: ["Storybook", "NPM Registry", "GitHub Actions", "Vite"],
    metrics: "85+ Components · 100% WCAG AAA Compliant",
    year: "2025",
    liveUrl: "https://example.com/prism",
    githubUrl: "https://github.com/example/prism-ui",
    color: "from-cyan-600/20 via-sky-500/20 to-blue-600/20",
    gradient: "linear-gradient(135deg, #0e7490 0%, #155e75 100%)",
    accentHex: "#06b6d4",
    mockupTheme: {
      badge: "Prism Tokens v1.8 · AAA Accessible",
      heroHeadline: "Mathematical Consistency For Design Engineering",
      subtext: "Harmonious typographic ratios, fluid spacing scales, and accessible contrast palettes out of the box.",
      sections: [
        {
          title: "Component Token Explorer",
          items: ["Token: --radius-card (16px / 1rem)", "Token: --motion-spring (350stiffness / 28damping)", "Token: --focus-ring (2px solid #6366f1)"]
        },
        {
          title: "Accessibility Verification Matrix",
          items: ["Color Contrast: 7.8:1 (Surpasses AAA)", "Full Keyboard Tab Index Navigation", "Screen Reader ARIA Live Announcements"]
        },
        {
          title: "Living Component Preview",
          items: ["Interactive Slider, Tooltip & Popover", "Fluid Dynamic Dock & Modal Triggers", "Staggered Animated Dropdowns"]
        }
      ]
    }
  },
  {
    id: "vortex-protocol",
    title: "Vortex Analytics Hub",
    subtitle: "Multi-Chain Liquidity Routing & Arbitrage Monitor",
    category: "Full Stack",
    summary: "Visual analytics platform tracking cross-chain DEX liquidity depth, slippage matrices, and MEV transactions.",
    description: "Vortex synthesizes complex on-chain mempool data into an intuitive dark cockpit interface. Financial analysts and quantitative traders leverage its sub-second live order book charts and automated routing simulations.",
    highlights: [
      "Custom WebSockets aggregator unifying feeds from 14 distinct blockchain networks.",
      "High-density data tables with virtualized scrolling rendering 100k transactions smoothly.",
      "Custom dark cosmic theme engineered to minimize eye strain during extended trading sessions."
    ],
    frontendTech: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Zustand"],
    backendTech: ["Node.js", "Redis", "Ethers.js", "PostgreSQL", "TimescaleDB"],
    metrics: "14 Chains Monitored · $1.2B Simulated Volume",
    year: "2026",
    liveUrl: "https://example.com/vortex",
    githubUrl: "https://github.com/example/vortex-protocol",
    color: "from-violet-600/20 via-purple-500/20 to-fuchsia-600/20",
    gradient: "linear-gradient(135deg, #3b0764 0%, #1e1b4b 100%)",
    accentHex: "#a855f7",
    mockupTheme: {
      badge: "Vortex DEX Feed · Block Time 0.8s",
      heroHeadline: "Real-Time Multi-Chain Liquidity & Execution Telemetry",
      subtext: "Track liquidity pools, optimize swap slippage, and monitor mempool transactions across 14 networks.",
      sections: [
        {
          title: "Live Liquidity Pools & Yield",
          items: ["ETH/USDC: $420M Depth (Fee 0.05%)", "SOL/USDC: $210M Depth (Fee 0.04%)", "BTC/USDT: $890M Depth (Fee 0.02%)"]
        },
        {
          title: "Routing Simulation Results",
          items: ["Trade Size: $500,000 · Optimal Path: 3 Splits", "Expected Slippage: 0.012% ($60)", "Gas Cost Saved: $148.20"]
        },
        {
          title: "Mempool MEV Defense Monitor",
          items: ["Private RPC Route: Active (Flashbots)", "Sandwich Attack Protection: 100%", "Transaction Confirmation: Instant (Block #1984210)"]
        }
      ]
    }
  }
];

export const CATEGORIES = ["All", "Full Stack", "Web3 / AI", "Creative / 3D", "Systems"] as const;
