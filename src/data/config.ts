export interface PersonalConfig {
  name: string;
  alias: string;
  eyebrow: string;
  role: string;
  flipWords: string[];
  headline: string;
  bio: string;
  statusText: string;
  location: string;
  heroPortrait: string;
  heroRoleLines: [string, string];
  locationDisplay: {
    line1: string;
    line2: string;
    line3: string;
  };
  email: string;
  socials: {
    github: string;
    linkedin: string;
    x: string;
    discord: string;
  };
  metrics: {
    label: string;
    value: string;
  }[];
  bentoStats: {
    timezone: string;
    experienceYears: string;
    shippedProjects: string;
    codeQualityScore: string;
    preferredStack: string[];
    currentFocus: string;
  };
}

export const PERSONAL_CONFIG: PersonalConfig = {
  name: "Zaryan Nugraha | Dev",
  alias: "Creative Engineer & Full-Stack Architect",
  eyebrow: "Hi, I am",
  role: "A Full Stack Web Developer",
  flipWords: [
    "Full-Stack Architect",
    "Creative Technologist",
    "UI/UX Motion Craftsman",
    "Performance Fanatic",
    "Systems Engineer"
  ],
  headline: "Crafting digital experiences where resilient engineering meets fluid motion.",
  bio: "Specializing in zero-compromise web applications, GPU-accelerated micro-interactions, and robust distributed backends. Obsessed with sub-millisecond response times, tactile feedback, and accessible craft.",
  statusText: "✦ Available for New Opportunities",
  location: "Indonesia",
  // Editorial Portrait Cutout: Drop your cutout image at public/portrait.png to replace
  heroPortrait: "/potrait.png",
  heroRoleLines: ["Full-Stack &", "Creative Developer"],
  locationDisplay: {
    line1: "Located",
    line2: "In",
    line3: "Surabaya",
  },
  email: "hello@anon.dev",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    x: "https://x.com",
    discord: "https://discord.com",
  },
  metrics: [
    { label: "Production Deployments", value: "140+" },
    { label: "Core Web Vitals Pass", value: "99.8%" },
    { label: "Average Lighthouse Score", value: "99/100" },
    { label: "Years Engineering", value: "6+" }
  ],
  bentoStats: {
    timezone: "UTC-8 (PST)",
    experienceYears: "6+ Years",
    shippedProjects: "24+ Shipped",
    codeQualityScore: "A+ Zero Debt",
    preferredStack: ["TypeScript", "React", "Next.js", "Node.js", "Tailwind", "GSAP"],
    currentFocus: "Web Performance, Motion Choreography & Edge Systems"
  }
};

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    logo: string;
  }[];
}

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Frontend Craft & Motion",
    description: "Creating tactile, buttery 60fps web applications with high visual precision.",
    skills: [
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "GSAP", logo: "https://cdn.simpleicons.org/greensock/0AE448" },
      { name: "Framer Motion", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg" }
    ]
  },
  {
    title: "Backend, Data & Cloud",
    description: "Resilient microservices, edge computing, streaming pipelines, and ACID databases.",
    skills: [
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Bun", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bun/bun-original.svg" },
      { name: "Go", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "Prisma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" },
      { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
      { name: "GraphQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg" },
      { name: "Cloudflare Workers", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflare/cloudflare-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
      { name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-original.svg" },
      { name: "GitHub Actions", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg" }
    ]
  },
  {
    title: "Architecture & Tooling",
    description: "System design, testing discipline, observability, and anti-fragile workflows.",
    skills: [
      { name: "Vite", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" },
      { name: "Turborepo", logo: "https://cdn.simpleicons.org/turborepo/EF4444" },
      { name: "Vitest", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitest/vitest-original.svg" },
      { name: "Playwright", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg" }
    ]
  }
];

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  bullets: string[];
  technologies: string[];
  metrics: string;
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    period: "2023 — Present",
    role: "Lead Frontend Systems Architect",
    company: "Apex Hypermedia",
    location: "San Francisco, CA (Remote)",
    type: "Full-Time",
    bullets: [
      "Architected the design system and rendering engine supporting 12M monthly active sessions, cutting first contentful paint by 42%.",
      "Pioneered GPU-accelerated motion guidelines ensuring zero frame drops on both low-power Android mobile devices and high-refresh displays.",
      "Mentored a distributed squad of 14 engineers across 4 timezones in anti-slop frontend engineering, modular TypeScript patterns, and testing."
    ],
    technologies: ["React", "TypeScript", "Next.js", "GSAP", "Tailwind CSS", "Playwright"],
    metrics: "42% faster FCP · 12M+ Monthly Users"
  },
  {
    period: "2021 — 2023",
    role: "Senior Creative Technologist",
    company: "Veloce Interactive Studio",
    location: "New York, NY",
    type: "Full-Time",
    bullets: [
      "Built immersive interactive web campaigns and product launch showcases for global luxury and tech brands.",
      "Engineered bespoke canvas particle systems and physics-driven scroll navigation with strict 60fps budgets.",
      "Created an open-source headless UI animation toolkit adopted by 5,000+ developers on GitHub."
    ],
    technologies: ["TypeScript", "Canvas 2D", "WebGL", "Framer Motion", "Lenis", "Zustand"],
    metrics: "3x Awwwards Site of the Day · 5k+ GitHub Stars"
  },
  {
    period: "2019 — 2021",
    role: "Full-Stack Software Engineer",
    company: "Synthetix Cloud Labs",
    location: "Austin, TX",
    type: "Full-Time",
    bullets: [
      "Designed and deployed real-time data streaming dashboards consuming 100k+ events/sec over WebSocket clusters.",
      "Optimized SQL query plans and Redis cache invalidation strategies, reducing p99 API latency from 450ms down to 38ms.",
      "Migrated monolithic frontend infrastructure to a modern Vite and React monorepo architecture."
    ],
    technologies: ["Node.js", "PostgreSQL", "Redis", "React", "Docker", "AWS"],
    metrics: "91% Latency Reduction · 100k events/sec"
  }
];
