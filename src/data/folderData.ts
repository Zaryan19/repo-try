// ─── Folder Data ────────────────────────────────────────────────────────────
// Replace `images` with real screenshot/thumbnail URLs for your portfolio.
// Each image should be ~16:10 ratio for best visual results inside the folder.

export interface FolderItem {
  id: string;
  title: string;
  count: number;
  accent: string; // subtle tint on folder tab & active count
  images: string[]; // 3–4 thumbnail URLs, front-to-back order
}

// Placeholder 16:10 thumbnails – swap with real <img src> paths in /public/
const placeholder = (bg: string, label: string) =>
  `https://placehold.co/320x200/${bg}/111111?text=${encodeURIComponent(label)}`;

export const FOLDERS: FolderItem[] = [
  {
    id: 'projects',
    title: 'Projects',
    count: 7,
    accent: '#111111',
    images: [
      '/images/projects/Projects (1).png',
      '/images/projects/Projects (2).png',
      '/images/projects/Projects (3).png',
      '/images/projects/Projects (4).png',
    ],
  },
  {
    id: 'certificates',
    title: 'Certificates',
    count: 6,
    accent: '#4F46E5',
    images: [
      placeholder('E2DDD2', 'Cert 01'),
      placeholder('E8E3D9', 'Cert 02'),
      placeholder('D8D2C5', 'Cert 03'),
      placeholder('E2DDD2', 'Cert 04'),
    ],
  },
];
