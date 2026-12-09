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
    title: "Simulasi Jaringan Komputer Stasiun Kereta Api",
    category: "Network Engineering",
    year: "2025",
    role: "Network Designer (Proyek Kelompok)",
    hook: "Perancangan dan simulasi topologi jaringan komputer antar-divisi untuk lingkungan stasiun kereta api menggunakan Cisco Packet Tracer.",
    problem: "Lingkungan operasional stasiun kereta api melibatkan berbagai divisi yang membutuhkan komunikasi data antar-perangkat dan antar-divisi secara terstruktur. Diperlukan perancangan topologi logis, skema pengalamatan IP, serta layanan DNS yang tepat dalam simulasi agar lalu lintas jaringan berjalan optimal tanpa konflik alamat.",
    solution: [
      "Merancang topologi jaringan multi-divisi pada Cisco Packet Tracer yang mencakup router, switch, server, dan end-device tiap divisi.",
      "Menerapkan pengalamatan IP, subnetting, serta konfigurasi routing dan switching untuk menghubungkan komunikasi antar-divisi.",
      "Mengonfigurasi layanan DNS agar perangkat dan layanan internal di dalam simulasi dapat diakses secara optimal.",
      "Melakukan pengujian konektivitas dan troubleshooting jaringan dasar pada simulasi, disertai praktik instalasi jaringan dasar berupa crimping kabel RJ45."
    ],
    results: [
      "Seluruh perangkat dan divisi dalam simulasi berhasil saling terhubung dengan pengujian konektivitas dan resolusi DNS yang berjalan optimal.",
      "Terbentuknya segmentasi jaringan antar-divisi yang rapi melalui penerapan subnetting dan tabel routing yang sesuai.",
      "Memperoleh pengalaman praktis dalam instalasi fisik dasar berupa crimping kabel RJ45 dan verifikasi koneksi jaringan."
    ],
    languagesAndFrameworks: [
      "IP Addressing & Subnetting",
      "Routing & Switching",
      "DNS Configuration",
      "Segmentasi Jaringan",
      "Troubleshooting Jaringan"
    ],
    toolsAndInfra: [
      "Cisco Packet Tracer"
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
    id: "takjil-finder-uiux",
    title: "Takjil Finder — Mobile App UI/UX",
    category: "UI/UX Design",
    year: "2025",
    role: "UI/UX Designer (Proyek UAS)",
    hook: "Perancangan antarmuka dan pengalaman pengguna aplikasi mobile untuk membantu pengguna menemukan masjid serta informasi pembagian takjil selama bulan Ramadan.",
    problem: "Selama bulan Ramadan, masyarakat sering kesulitan mengetahui lokasi masjid terdekat yang menyediakan pembagian takjil beserta informasi detailnya secara cepat. Dibutuhkan rancangan aplikasi mobile yang memiliki alur navigasi sederhana, pencarian yang praktis, dan penyajian informasi yang jelas agar mudah digunakan oleh berbagai kalangan.",
    solution: [
      "Menyusun User Flow dan Design System yang konsisten di Figma untuk menjaga keseragaman komponen visual, tipografi, dan hierarki informasi.",
      "Merancang alur lengkap mulai dari Authentication (Splash/Flash Screen, Login, Register), Home Page, hingga fitur Explore dengan Search dan Filter.",
      "Mendesain halaman Detail Informasi Masjid yang terintegrasi dengan alur navigasi Google Maps, kontak WhatsApp, sistem ulasan (review), serta fitur Favorit Masjid.",
      "Melengkapi pengalaman pengguna dengan halaman Notifikasi, Manajemen Profil Pengguna, Pengaturan Akun, About Us, serta interactive prototyping untuk simulasi alur penggunaan."
    ],
    results: [
      "Menghasilkan prototipe interaktif end-to-end dengan cakupan 10+ alur halaman utama yang siap diuji coba dan dikembangkan lebih lanjut.",
      "Menciptakan alur pencarian dan akses detail lokasi masjid yang ringkas untuk meminimalkan jumlah langkah pengguna saat mencari informasi takjil.",
      "Membangun Design System yang terstruktur sehingga komponen antarmuka mudah digunakan kembali dan konsisten di seluruh layar."
    ],
    languagesAndFrameworks: [
      "User Interface Design",
      "User Experience Design",
      "Prototyping",
      "User Flow",
      "Design System"
    ],
    toolsAndInfra: [
      "Figma"
    ],
    imageUrl: "/images/projects/Projects (2).png",
    accentHex: "#4F46E5",
    mockupTheme: {
      badge: "Figma · Mobile App UI/UX",
      heroHeadline: "Takjil Finder — Mobile App UI/UX",
      subtext: "Temukan masjid terdekat dan informasi pembagian takjil selama bulan Ramadan.",
      sections: [
        {
          title: "Alur Utama",
          items: ["Authentication & Onboarding", "Explore, Search & Filter Masjid", "Detail Masjid, Maps & Review"]
        }
      ]
    }
  },
  {
    id: "portal-desa-tambakrigadung",
    title: "Portal Digital & Layanan Informasi Desa Tambakrigadung",
    category: "Full-Stack Web App",
    year: "2026",
    role: "Full-Stack Developer",
    hook: "Platform informasi publik satu pintu dan direktori kurasi UMKM warga berbasis RESTful API untuk digitalisasi pelayanan Pemerintah Desa Tambakrigadung.",
    problem: "Pemerintah Desa Tambakrigadung sebelumnya belum memiliki pusat informasi digital resmi di mesin pencari; kabar kegiatan desa sering tenggelam di grup percakapan warga, dan produk UMKM lokal hanya dikenal saat momen bazar tertentu. Warga maupun instansi luar kesulitan mengakses profil pemerintahan, transparansi anggaran (APBDes), serta kontak resmi pimpinan desa secara cepat.",
    solution: [
      "Merancang arsitektur basis data relasional 18 tabel dan 2 tipe enumerasi menggunakan PostgreSQL (Supabase) dan Prisma ORM, serta membangun RESTful API dengan Express.js.",
      "Membangun alur kurasi mandiri UMKM di mana warga dapat mendaftar dengan status awal PENDING hingga diverifikasi admin menjadi APPROVED sebelum tampil di direktori publik.",
      "Menerapkan proteksi endpoint berbasis JWT khusus peran SUPER_ADMIN serta pencatatan riwayat perubahan otomatis (audit logs) untuk menjaga akuntabilitas data.",
      "Mengintegrasikan Supabase Storage untuk manajemen foto galeri, berita kegiatan desa, dan pengarsipan dokumen PDF transparansi APBDes."
    ],
    results: [
      "Berhasil mengintegrasikan 18 entitas basis data dan 20+ endpoint RESTful API ke dalam 6 halaman publik serta 14 antarmuka panel kendali admin tanpa hardcoded data.",
      "Menerapkan validasi unggahan multi-berkas (magic bytes & batas ukuran) serta indeks kueri basis data untuk menjaga keamanan dan kecepatan akses aset media.",
      "Menyediakan ruang promosi digital 24 jam bagi pelaku UMKM lokal serta arsip digital permanen untuk transparansi APBDes dan dokumentasi kegiatan desa."
    ],
    languagesAndFrameworks: [
      "Node.js",
      "Express.js",
      "React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS"
    ],
    toolsAndInfra: [
      "PostgreSQL",
      "Prisma ORM",
      "Supabase Storage",
      "JWT",
      "Multer",
      "Postman",
      "Vercel",
      "Netlify"
    ],
    imageUrl: "/images/projects/Projects (3).png",
    accentHex: "#D97706",
    mockupTheme: {
      badge: "Portal Desa Tambakrigadung · RESTful API",
      heroHeadline: "Portal Digital & Layanan Informasi Desa Tambakrigadung",
      subtext: "Informasi publik satu pintu, transparansi APBDes, dan direktori kurasi UMKM warga.",
      sections: [
        {
          title: "Fitur Utama",
          items: ["Direktori Kurasi UMKM (PENDING → APPROVED)", "Transparansi APBDes (PDF)", "14 Panel Kendali Admin & Audit Logs"]
        }
      ]
    }
  },
  {
    id: "internship-portal-system",
    title: "Sistem Informasi Portal Rekrutmen Magang",
    category: "Full-Stack Web App",
    year: "2025",
    role: "Full-Stack Web Developer (Proyek Kelompok)",
    hook: "Sistem informasi berbasis web berarsitektur MVC untuk menghubungkan perusahaan penyedia lowongan dengan calon peserta magang secara terstruktur.",
    problem: "Proses penyebaran informasi lowongan magang serta pengumpulan berkas lamaran sering kali tersebar dan sulit dipantau secara terpusat. Dibutuhkan sistem informasi web yang mampu mengakomodasi kebutuhan tiga peran berbeda—perusahaan yang mengelola lowongan, pelamar yang mendaftar dan mengunggah berkas, serta administrator yang mengawasi aktivitas data dalam satu alur terpadu.",
    solution: [
      "Menerapkan paradigma Object-Oriented Programming (OOP) dan arsitektur Model-View-Controller (MVC) menggunakan PHP untuk memisahkan logika bisnis, pengolahan data, dan antarmuka pengguna.",
      "Membangun sistem autentikasi, otorisasi multi-role, dan session management untuk membedakan hak akses antara pelamar magang, pihak perusahaan, dan administrator.",
      "Mengembangkan fitur manajemen lowongan magang bagi perusahaan, pendaftaran lowongan serta manajemen profil pengguna, hingga dashboard admin untuk pengawasan data.",
      "Mengimplementasikan form validation dan file upload handling pada basis data MySQL untuk memfasilitasi unggah dokumen CV dan portofolio pelamar secara aman."
    ],
    results: [
      "Menghasilkan aplikasi web rekrutmen magang terintegrasi dengan pemisahan hak akses multi-role yang berjalan sesuai alur pendaftaran hingga pengelolaan data.",
      "Mewujudkan struktur kode yang modular dan mudah dipelihara melalui penerapan prinsip OOP dan pola arsitektur MVC.",
      "Memfasilitasi pengelolaan berkas lamaran digital (CV dan portofolio) beserta pemantauan aktivitas pengguna dalam satu basis data MySQL terpusat."
    ],
    languagesAndFrameworks: [
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
      "OOP & MVC Architecture",
      "Session Management",
      "Form Validation",
      "File Upload Handling"
    ],
    toolsAndInfra: [
      "Visual Studio Code",
      "phpMyAdmin",
      "XAMPP"
    ],
    imageUrl: "/images/projects/Projects (4).png",
    accentHex: "#EC4899",
    mockupTheme: {
      badge: "PHP OOP & MVC · MySQL",
      heroHeadline: "Sistem Informasi Portal Rekrutmen Magang",
      subtext: "Menghubungkan perusahaan penyedia lowongan dengan calon peserta magang secara terstruktur.",
      sections: [
        {
          title: "Fitur Multi-Role",
          items: ["Pelamar: Daftar & Unggah CV", "Perusahaan: Kelola Lowongan", "Admin: Pengawasan Data"]
        }
      ]
    }
  },
  {
    id: "pawtrack-mobile-app",
    title: "PawTrack — Pet Care & Health Monitoring App",
    category: "Mobile App",
    year: "2025",
    role: "Mobile Developer (Proyek Kelompok)",
    hook: "Aplikasi mobile berbasis Flutter untuk mencatat aktivitas harian, memantau kesehatan hewan peliharaan, dan memberikan rekomendasi perawatan secara real-time.",
    problem: "Pemilik hewan peliharaan sering kesulitan memantau catatan aktivitas harian, perkembangan berat badan, serta kebutuhan perawatan spesifik sesuai karakteristik hewan secara teratur. Diperlukan aplikasi mobile terpusat dengan sinkronisasi data real-time dan pemisahan hak akses antara pengguna umum dan administrator.",
    solution: [
      "Membangun aplikasi mobile lintas platform menggunakan Flutter dan Dart dengan pengelolaan state terstruktur menggunakan Riverpod.",
      "Mengintegrasikan Firebase Authentication, Cloud Firestore, dan Real-Time Database dengan Role-Based Access Control (RBAC) untuk membedakan fitur pengguna dan dashboard administrator.",
      "Mengembangkan fitur manajemen profil hewan peliharaan, jurnal aktivitas harian, monitoring berat badan dengan visualisasi statistik dan grafik, serta dukungan Dark Mode.",
      "Menerapkan Rule-Based Recommendation System untuk memberikan saran perawatan yang relevan berdasarkan karakteristik masing-masing hewan peliharaan."
    ],
    results: [
      "Menghasilkan aplikasi mobile pemantauan hewan peliharaan dengan sinkronisasi data real-time yang responsif di seluruh perangkat pengguna.",
      "Menyajikan pemantauan berat badan dan aktivitas harian dalam bentuk visualisasi statistik dan grafik yang mudah dipahami pemilik hewan.",
      "Mewujudkan pemisahan alur kerja yang terstruktur antara pengguna dan administrator melalui sistem autentikasi multi-role."
    ],
    languagesAndFrameworks: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Firebase Authentication",
      "Cloud Firestore",
      "Real-Time Database",
      "Rule-Based Recommendation System"
    ],
    toolsAndInfra: [
      "Flutter",
      "Dart",
      "Firebase",
      "Android Studio"
    ],
    imageUrl: "/images/projects/Projects (5).png",
    accentHex: "#10B981",
    mockupTheme: {
      badge: "Flutter & Firebase · Mobile App",
      heroHeadline: "PawTrack — Pet Care & Health Monitoring App",
      subtext: "Catat aktivitas harian, pantau kesehatan, dan dapatkan rekomendasi perawatan hewan peliharaan.",
      sections: [
        {
          title: "Fitur Utama",
          items: ["Jurnal Aktivitas & Berat Badan", "Rule-Based Recommendation System", "Firebase RBAC & Real-Time Sync"]
        }
      ]
    }
  },
  {
    id: "quiz-negara-mobile-app",
    title: "Quiz Negara — Interactive Geography Learning App",
    category: "Mobile App",
    year: "2025",
    role: "Mobile Developer (Proyek Kelompok)",
    hook: "Aplikasi kuis mobile interaktif berbasis Flutter sebagai media pembelajaran geografi dan budaya dunia dengan tingkat kesulitan bertahap.",
    problem: "Pembelajaran mengenai geografi dan budaya dunia sering terasa monoton apabila hanya disampaikan melalui bacaan statis tanpa interaksi langsung. Dibutuhkan media pembelajaran mobile yang eye-friendly, memiliki tingkat kesulitan bertahap, serta memberikan umpan balik langsung agar proses belajar lebih menarik.",
    solution: [
      "Mengembangkan aplikasi mobile interaktif menggunakan Flutter dan Dart dengan penerapan Object-Oriented Programming (OOP), Encapsulation, dan State Management via StatefulWidget.",
      "Merancang antarmuka pengguna yang eye-friendly berlandaskan prinsip UI/UX Design dan Material Design, dilengkapi animasi transisi yang halus menggunakan Animation Controller.",
      "Membangun sistem kuis interaktif dengan tingkat kesulitan bertahap (Easy, Medium, Hard) serta validasi jawaban secara real-time.",
      "Menambahkan komponen progress bar dinamis, score keeper visual, serta dialog hasil dan sistem penilaian untuk memberikan umpan balik langsung kepada pengguna."
    ],
    results: [
      "Menghadirkan pengalaman belajar geografi dan budaya dunia yang interaktif melalui tiga tingkat kesulitan kuis (Easy, Medium, Hard).",
      "Memberikan umpan balik evaluasi belajar secara langsung lewat validasi jawaban real-time, score keeper visual, dan ringkasan skor akhir.",
      "Menciptakan antarmuka mobile yang nyaman dipandang dan responsif berkat penerapan Material Design serta animasi transisi yang terukur."
    ],
    languagesAndFrameworks: [
      "Flutter",
      "Dart",
      "OOP & Encapsulation",
      "State Management (StatefulWidget)",
      "Animation Controller",
      "Material Design",
      "UI/UX Design"
    ],
    toolsAndInfra: [
      "Flutter",
      "Dart",
      "Android Studio"
    ],
    imageUrl: "/images/projects/Projects (6).png",
    accentHex: "#8B5CF6",
    mockupTheme: {
      badge: "Flutter · Material Design",
      heroHeadline: "Quiz Negara — Interactive Geography Learning App",
      subtext: "Media pembelajaran geografi dan budaya dunia dengan tingkat kesulitan bertahap.",
      sections: [
        {
          title: "Level Kuis",
          items: ["Easy, Medium & Hard", "Real-Time Answer Validation", "Progress Bar & Score Keeper"]
        }
      ]
    }
  },
  {
    id: "escape-the-room-3d-game",
    title: "Escape The Room — 3D Puzzle Adventure Game",
    category: "Game Development",
    year: "2025",
    role: "Game Developer (Proyek Kelompok)",
    hook: "Game 3D first-person puzzle adventure berbasis Unity dengan enam level tantangan interaktif untuk menguji logika dan ketangkasan pemain.",
    problem: "Game edukasi maupun teka-teki sering kali terasa repetitif apabila hanya mengandalkan satu pola permainan yang sama dari awal hingga akhir. Dibutuhkan game 3D first-person yang mampu menyajikan variasi mekanisme tantangan di tiap level serta sistem penyimpanan progres agar pengalaman bermain tetap seru dan menantang.",
    solution: [
      "Membangun game 3D first-person di Unity dengan menerapkan prinsip Object-Oriented Programming (OOP), Game Logic, Collision Detection, dan Event Handling.",
      "Merancang enam level permainan dengan mekanisme tantangan yang bervariasi, meliputi memindahkan objek (puzzle interaktif), quiz, tebak gambar, parkour, mengumpulkan koin, hingga menemukan tombol tersembunyi.",
      "Mengimplementasikan sistem progress level dan fitur save progress agar pemain dapat melanjutkan permainan secara bertahap hingga mencapai akhir permainan.",
      "Mendesain antarmuka Main Menu dan Pengaturan Permainan yang intuitif menggunakan Unity UI dan Canva."
    ],
    results: [
      "Menghasilkan game 3D first-person puzzle adventure yang utuh dengan enam level tantangan berbeda yang berjalan stabil dari awal hingga akhir.",
      "Meningkatkan variasi pengalaman bermain melalui kombinasi puzzle logika, interaksi objek, dan rintangan parkour dalam satu alur permainan terpadu.",
      "Memastikan progres pemain tersimpan secara akurat antar-level melalui integrasi sistem progress level dan save progress."
    ],
    languagesAndFrameworks: [
      "Object-Oriented Programming (OOP)",
      "Game Logic",
      "Collision Detection",
      "Event Handling",
      "User Interface Design"
    ],
    toolsAndInfra: [
      "Unity",
      "Visual Studio Code",
      "Canva"
    ],
    imageUrl: "/images/projects/Projects (7).png",
    accentHex: "#0EA5E9",
    mockupTheme: {
      badge: "Unity 3D · First-Person Puzzle",
      heroHeadline: "Escape The Room — 3D Puzzle Adventure Game",
      subtext: "Enam level tantangan interaktif: puzzle objek, quiz, tebak gambar, parkour, dan tombol tersembunyi.",
      sections: [
        {
          title: "Mekanisme & Fitur",
          items: ["6 Level Tantangan Berbeda", "Progress Level & Save Progress", "Collision Detection & Event Handling"]
        }
      ]
    }
  }
];
