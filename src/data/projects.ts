export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  role?: string;
  hook: string;
  problem: string;
  solution: string[];
  results: string[];
  languagesAndFrameworks: string[];
  toolsAndInfra: string[];
  imageUrl: string;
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
    id: "railway-network-simulation",
    title: "Simulasi & Infrastruktur Jaringan Stasiun Kereta Api",
    category: "Network Engineering",
    year: "2025",
    role: "Network Designer & Infrastructure Engineer (Proyek Kelompok)",
    hook: "Perancangan topologi jaringan enterprise, subnetting antar-divisi, serta instalasi fisik kabel jaringan untuk lingkungan operasional stasiun kereta api.",
    problem: "Lingkungan stasiun kereta api memiliki berbagai unit operasional—seperti loket tiket, administrasi, keamanan, dan ruang server—yang membutuhkan komunikasi jaringan stabil dan tersegmentasi. Tantangannya adalah mencegah konflik IP maupun kepadatan broadcast traffic antar-divisi, sekaligus memastikan standar instalasi kabel fisik berjalan tanpa gangguan konektivitas.",
    solution: [
      "Merancang topologi jaringan multi-divisi secara terstruktur di Cisco Packet Tracer yang menghubungkan router, switch, server lokal, dan end-device tiap unit kerja.",
      "Menerapkan skema pengalamatan IP dan subnetting yang efisien untuk memisahkan jalur komunikasi tiap divisi namun tetap terhubung melalui konfigurasi routing dan switching.",
      "Mengonfigurasi layanan DNS server internal agar akses ke layanan maupun perangkat jaringan lokal dapat berjalan menggunakan nama domain secara optimal.",
      "Melakukan instalasi lapisan fisik secara langsung, meliputi crimping kabel RJ45 serta pengujian dan troubleshooting konektivitas jaringan secara menyeluruh."
    ],
    results: [
      "Mencapai tingkat keberhasilan pengiriman paket 100% antar seluruh divisi dalam pengujian konektivitas (ICMP ping) dan resolusi DNS pada simulasi.",
      "Meminimalkan risiko broadcast storm dan tabrakan IP melalui segmentasi jaringan yang terisolasi rapi per divisi.",
      "Memastikan seluruh kabel jaringan RJ45 hasil crimping berfungsi normal tanpa error pinout maupun packet loss saat pengujian fisik."
    ],
    languagesAndFrameworks: [
      "IP Addressing & Subnetting",
      "Routing & Switching",
      "DNS Configuration",
      "Network Segmentation",
      "Network Troubleshooting"
    ],
    toolsAndInfra: [
      "Cisco Packet Tracer",
      "Router & Switch",
      "Local Server",
      "RJ45 Crimping & Cable Tester"
    ],
    imageUrl: "/images/projects/Projects (1).png",
    accentHex: "#111111",
    mockupTheme: {
      badge: "Cisco Packet Tracer · Multi-Division Topology",
      heroHeadline: "Simulasi & Infrastruktur Jaringan Stasiun Kereta Api",
      subtext: "Segmentasi jaringan antar-divisi, konfigurasi DNS internal, dan instalasi fisik RJ45.",
      sections: [
        {
          title: "Topologi & Routing",
          items: ["Router & Switch Multi-Divisi", "IP Addressing & Subnetting", "Internal DNS Server"]
        },
        {
          title: "Pengujian Konektivitas",
          items: ["ICMP Ping: 100% Success", "RJ45 Crimping & Cable Tester: Pass"]
        }
      ]
    }
  },
  {
    id: "aura-ai-workspace",
    title: "Aura Neural Canvas",
    category: "Web App",
    year: "2026",
    role: "Frontend & Motion Engineer",
    hook: "Spatial node-graph AI workflow builder with infinite 60fps pan/zoom and instant prompt chaining.",
    problem: "Prompt engineering teams struggled to manage complex multi-step LLM pipelines inside linear chat interfaces, losing visibility into branching context and token costs.",
    solution: [
      "Engineered a hardware-accelerated spatial canvas supporting 500+ connected nodes with smooth zoom.",
      "Built real-time streaming SSE token pipes with automatic DAG cycle detection.",
      "Designed tactile spring-physics node snapping and keyboard-first command palettes."
    ],
    results: [
      "3.2x faster prompt iteration cycles across beta engineering teams.",
      "12ms average canvas interaction latency with 400+ active nodes.",
      "99.4% Lighthouse Performance score on desktop."
    ],
    languagesAndFrameworks: ["TypeScript", "React 19", "GSAP", "Tailwind CSS", "Python"],
    toolsAndInfra: ["FastAPI", "PostgreSQL", "Cloudflare Workers", "OpenTelemetry"],
    imageUrl: "/images/projects/Projects (2).png",
    accentHex: "#4F46E5",
    mockupTheme: {
      badge: "Aura Spatial v2.0 · Multi-Model",
      heroHeadline: "Orchestrate Autonomous AI Pipelines Visually",
      subtext: "Chain reasoning models, vector stores, and custom tool calls on an infinite 60fps spatial canvas.",
      sections: [
        {
          title: "Active Workflow Graph",
          items: ["Input Parser → Vector Retrieval", "Context Synthesis → Reasoning Node", "Structured JSON Output"]
        }
      ]
    }
  },
  {
    id: "krypton-synth",
    title: "Krypton Web Studio",
    category: "Developer Tool",
    year: "2025",
    role: "Creative Technologist",
    hook: "Browser-native polyphonic synthesizer and AudioWorklet DSP studio with zero-plugin latency.",
    problem: "Web-based audio tools historically suffered from audio crackling and main-thread jank whenever UI animations ran alongside real-time DSP synthesis.",
    solution: [
      "Compiled Rust DSP oscillators to WebAssembly running inside dedicated AudioWorklet threads.",
      "Built a 60fps Canvas 2D oscilloscope and spectrum analyzer decoupled from audio processing.",
      "Added full Web MIDI API hardware controller mapping with velocity sensitivity."
    ],
    results: [
      "4.1ms audio buffer latency across 32 simultaneous polyphonic voices.",
      "Zero audio dropouts under heavy UI interaction.",
      "Adopted by 4,000+ electronic producers for browser-based sketching."
    ],
    languagesAndFrameworks: ["TypeScript", "Rust", "WebAssembly", "Tailwind CSS"],
    toolsAndInfra: ["AudioWorklet", "Web MIDI API", "IndexedDB", "Vite"],
    imageUrl: "/images/projects/Projects (3).png",
    accentHex: "#D97706",
    mockupTheme: {
      badge: "Krypton AudioWorklet · 96kHz",
      heroHeadline: "Modular Algorithmic Synthesis Directly in Browsers",
      subtext: "Craft rich soundscapes and reactive visualizers with zero plugin installation.",
      sections: [
        {
          title: "Oscillator Matrix",
          items: ["OSC-1: Sawtooth 2x", "OSC-2: FM Square 0.5x", "Filter: 24dB Low-Pass"]
        }
      ]
    }
  },
  {
    id: "nexus-commerce",
    title: "Nexus Headless Engine",
    category: "SaaS Platform",
    year: "2026",
    role: "Lead Frontend Architect",
    hook: "Sub-second headless e-commerce storefront with optimistic cart state and global edge caching.",
    problem: "High-traffic direct-to-consumer drops experienced checkout bottlenecks and sluggish page transitions that hurt mobile conversion rates.",
    solution: [
      "Architected an edge-cached Next.js storefront with optimistic UI cart and currency switching.",
      "Implemented distributed inventory locking in Redis to prevent overselling during flash drops.",
      "Crafted interruptible drawer and product-card transitions tuned for mobile touch."
    ],
    results: [
      "0.28s median page load time globally.",
      "14.8% conversion lift on mobile checkout flows.",
      "100/100 Core Web Vitals across mobile and desktop."
    ],
    languagesAndFrameworks: ["TypeScript", "Next.js", "React 19", "Tailwind CSS", "GraphQL"],
    toolsAndInfra: ["Stripe", "PostgreSQL", "Redis", "Cloudflare CDN"],
    imageUrl: "/images/projects/Projects (4).png",
    accentHex: "#EC4899",
    mockupTheme: {
      badge: "Nexus Commerce v3.0 · Edge Storefront",
      heroHeadline: "Instantaneous Global Commerce Without Compromise",
      subtext: "Zero-lag cart interactions and multi-currency settlement at edge speed.",
      sections: [
        {
          title: "Edge Inventory",
          items: ["US-East: 12ms", "EU-Central: 18ms", "AP-Southeast: 15ms"]
        }
      ]
    }
  },
  {
    id: "chronos-os",
    title: "Chronos Spatial OS",
    category: "Web App",
    year: "2025",
    role: "UI & Systems Engineer",
    hook: "Browser-based spatial window manager with deterministic physics, tiling, and virtual workspaces.",
    problem: "Remote engineering teams needed a unified browser workspace that felt as responsive as a native tiling window manager without installing desktop software.",
    solution: [
      "Built a custom Z-index window stack with snap-to-grid tiling and momentum drag physics.",
      "Implemented persistent workspace state synced to local IndexedDB.",
      "Added keyboard-first shortcuts for instant window switching and split-pane layouts."
    ],
    results: [
      "60fps window drag and resize performance across 12+ open panes.",
      "Sub-50ms workspace state restoration on reload.",
      "Featured in 2x frontend design engineering showcases."
    ],
    languagesAndFrameworks: ["TypeScript", "React", "GSAP", "Tailwind CSS"],
    toolsAndInfra: ["IndexedDB", "WebSockets", "Vite", "Playwright"],
    imageUrl: "/images/projects/Projects (5).png",
    accentHex: "#10B981",
    mockupTheme: {
      badge: "Chronos OS · Spatial Windowing",
      heroHeadline: "Native-Grade Window Management in the Browser",
      subtext: "Deterministic tiling, momentum physics, and instant workspace switching.",
      sections: [
        {
          title: "Active Workspaces",
          items: ["Workspace 01: Code & Terminal", "Workspace 02: Telemetry", "Workspace 03: Docs"]
        }
      ]
    }
  },
  {
    id: "vortex-protocol",
    title: "Vortex Liquidity",
    category: "Web App",
    year: "2026",
    role: "Full-Stack Developer",
    hook: "Multi-chain liquidity aggregator and real-time swap routing simulator with slippage telemetry.",
    problem: "DeFi traders lacked transparent pre-trade routing simulations showing exact gas, slippage, and MEV protection across fragmented liquidity pools.",
    solution: [
      "Built a multi-hop pathfinding simulator comparing 14 networks in real time.",
      "Integrated private RPC routing telemetry to visualize MEV sandwich protection.",
      "Designed a high-contrast, scannable execution summary with instant quote refreshes."
    ],
    results: [
      "0.8s average quote refresh across 14 supported networks.",
      "Saved users an average of 0.18% slippage per split-route swap.",
      "Zero failed quote renders under simulated high-load stress tests."
    ],
    languagesAndFrameworks: ["TypeScript", "React 19", "Next.js", "Tailwind CSS", "Go"],
    toolsAndInfra: ["PostgreSQL", "Redis", "Docker", "Vercel"],
    imageUrl: "/images/projects/Projects (6).png",
    accentHex: "#8B5CF6",
    mockupTheme: {
      badge: "Vortex DEX Feed · 0.8s Refresh",
      heroHeadline: "Real-Time Multi-Chain Liquidity & Execution Telemetry",
      subtext: "Optimize swap slippage and inspect split-route execution across 14 networks.",
      sections: [
        {
          title: "Routing Simulation",
          items: ["Optimal Path: 3 Splits", "Expected Slippage: 0.012%", "MEV Protection: Active"]
        }
      ]
    }
  },
  {
    id: "prism-analytics",
    title: "Prism Telemetry",
    category: "Developer Tool",
    year: "2026",
    role: "Systems & Frontend Engineer",
    hook: "Distributed tracing and edge log aggregation dashboard with virtual-scrolled flamegraphs.",
    problem: "Engineering teams debugging edge workers struggled with slow log viewers that froze when filtering hundreds of thousands of structured JSON events.",
    solution: [
      "Built a virtual-scrolled log viewer capable of rendering 500k+ live events smoothly.",
      "Integrated OpenTelemetry trace correlation with interactive p50/p95/p99 breakdowns.",
      "Optimized query filtering with debounced worker-thread indexing."
    ],
    results: [
      "1.2M events/sec ingestion capacity with < 15ms query latency.",
      "Zero UI freezes when inspecting 500k+ buffered log lines.",
      "8.4x Zstd compression ratio on archived trace payloads."
    ],
    languagesAndFrameworks: ["TypeScript", "React 19", "Tailwind CSS", "Go"],
    toolsAndInfra: ["ClickHouse", "Redis", "Cloudflare Workers", "OpenTelemetry"],
    imageUrl: "/images/projects/Projects (7).png",
    accentHex: "#0EA5E9",
    mockupTheme: {
      badge: "Prism Edge Telemetry · 99.99% Uptime",
      heroHeadline: "Real-Time Distributed Tracing & Edge Observability",
      subtext: "Inspect every request lifecycle and isolate p99 bottlenecks without sampling loss.",
      sections: [
        {
          title: "Global PoP Latency",
          items: ["SIN: 11ms p95", "NRT: 14ms p95", "FRA: 18ms p95"]
        }
      ]
    }
  }
];
