// ─── Folder Data ────────────────────────────────────────────────────────────
// Replace `images` with real screenshot/thumbnail URLs for your portfolio.
// Each image should be ~16:10 ratio for best visual results inside the folder.

export interface FolderItem {
  id: string;
  title: string;
  count: number;
  accent: string; // subtle tint on folder tab & active count
  images: string[]; // 3–4 thumbnail URLs, front-to-back order
  galleryImages?: string[]; // full list of images shown in the tab gallery
}

export const FOLDERS: FolderItem[] = [
  {
    id: 'projects',
    title: 'Projects',
    count: 7,
    accent: '#111111',
    images: [
      '/images/projects/Projects (4).png',
      '/images/projects/Projects (3).png',
      '/images/projects/Projects (2).png',
      '/images/projects/Projects (1).png',
    ],
  },
  {
    id: 'certificates',
    title: 'Certificates',
    count: 6,
    accent: '#4F46E5',
    images: [
      '/images/certificates/Sertifikat (1).png',
      '/images/certificates/Sertifikat (6).png',
      '/images/certificates/Sertifikat (5).png',
      '/images/certificates/Sertifikat (4).png',
    ],
    galleryImages: [
      '/images/certificates/Sertifikat (4).png',
      '/images/certificates/Sertifikat (5).png',
      '/images/certificates/Sertifikat (6).png',
      '/images/certificates/Sertifikat (1).png',
      '/images/certificates/Sertifikat (1).jpg',
      '/images/certificates/Sertifikat (3).jpg',
    ],
  },
];
