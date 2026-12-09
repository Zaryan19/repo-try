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
  whatsappDisplay: string;
  whatsappNumber: string;
  whatsappPrefillMessage: string;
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
  statusText: "Available for New Opportunities",
  location: "Kab. Sidoarjo",
  // Editorial Portrait Cutout: Drop your cutout image at public/portrait.png to replace
  heroPortrait: "/potrait.png",
  heroRoleLines: ["Full-Stack &", "Creative Developer"],
  locationDisplay: {
    line1: "Located",
    line2: "In",
    line3: "Kab. Sidoarjo",
  },
  email: "zaryanugraha@gmail.com",
  whatsappDisplay: "+62 819-4402-4734",
  whatsappNumber: "6281944024734",
  whatsappPrefillMessage: "Hi, I found your portfolio and would like to discuss a potential opportunity with you.",
  socials: {
    github: "https://github.com/Zaryan19",
    linkedin: "https://www.linkedin.com/in/zaryan-nugraha-107759319?utm_source=share_via&utm_content=profile&utm_medium=member_android",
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

const REST_API_ICON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36' fill='none'><rect width='36' height='36' rx='8' fill='%230F766E'/><text x='18' y='22' text-anchor='middle' font-family='monospace' font-size='11' font-weight='bold' fill='%23ffffff'>API</text></svg>";

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Frontend Craft & Motion",
    description: "Teknologi untuk membangun tampilan dan interaksi antarmuka.",
    skills: [
      { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Framer Motion", logo: "https://cdn.simpleicons.org/framer/0055FF" }
    ]
  },
  {
    title: "Backend, Data & Cloud",
    description: "Teknologi untuk pengembangan server, API, database, dan layanan cloud.",
    skills: [
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
      { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { name: "Laravel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "Supabase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
      { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
      { name: "RESTful API", logo: REST_API_ICON }
    ]
  },
  {
    title: "Architecture & Tooling",
    description: "Tools untuk desain, perancangan sistem, dan pengembangan perangkat lunak.",
    skills: [
      { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
      { name: "Cisco Packet Tracer", logo: "https://cdn.simpleicons.org/cisco/1BA0D7" },
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
      { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
      { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      { name: "Canva", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg" }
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
    period: "2024 — Present",
    role: "Software Developer & UI/UX Designer",
    company: "Academic & Independent Projects",
    location: "Universitas Negeri Surabaya — Manajemen Informatika",
    type: "Full-Time",
    bullets: [
      "Merancang UI/UX dan mengembangkan aplikasi web menggunakan React.js, Node.js, Express.js, PostgreSQL, serta PHP (MVC), termasuk sistem informasi publik dan platform rekrutmen magang.",
      "Merancang antarmuka pengguna, prototipe interaktif, dan design system menggunakan Figma, serta mengembangkan aplikasi mobile lintas platform menggunakan Flutter & Dart dengan integrasi Firebase.",
      "Mengembangkan game 3D berbasis Unity serta merancang dan mengonfigurasi simulasi jaringan multi-divisi, termasuk subnetting menggunakan Cisco Packet Tracer."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "PHP", "Laravel", "MySQL", "PostgreSQL", "Supabase", "Flutter", "Dart", "Firebase", "Figma", "Unity", "Cisco Packet Tracer"],
    metrics: "7+ Projects · Web, Mobile, UI/UX & Software Development"
  },
  {
    period: "July 2024 — Sept 2024",
    role: "Pramuniaga (Sales Assistant)",
    company: "PT. Ramayana Lestari Sentosa Tbk",
    location: "Dki Jakarta, Jakarta Timur",
    type: "Praktik Kerja Lapangan",
    bullets: [
      "Melayani pelanggan dengan memberikan informasi produk, membantu pemilihan barang, serta menangani transaksi penjualan.",
      "Menata dan memastikan ketersediaan produk, melakukan pengecekan stok, serta menjaga kerapian area penjualan.",
      "Mendukung aktivitas promosi dan pencapaian target penjualan melalui pelayanan pelanggan yang komunikatif."
    ],
    technologies: ["Customer Service", "Sales & Promotion", "Inventory & Stock Check", "Product Merchandising", "Communication"],
    metrics: ""
  }
];
