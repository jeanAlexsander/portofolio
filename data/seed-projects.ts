import type { Project } from "@/lib/types";

/**
 * Data awal (seed) dari CV.
 *
 * PRD mencatat bahwa deskripsi panjang, peran, dan tangkapan layar tiap project
 * belum tersedia di CV. Teks di bawah ini adalah deskripsi ringkas yang aman dan
 * perlu diverifikasi/dilengkapi Jean. Setelah Supabase aktif, data ini bisa
 * diganti lewat /admin tanpa mengubah kode.
 */
export const seedProjects: Project[] = [
  {
    id: "seed-gkj-dashboard",
    slug: "gkj-arcawinangun-dashboard",
    title: "GKJ Arcawinangun — Dashboard Rekap Persembahan",
    title_en: "GKJ Arcawinangun — Offering Recap Dashboard",
    summary:
      "Dashboard internal untuk mencatat dan merekap data persembahan jemaat GKJ Arcawinangun.",
    summary_en:
      "An internal dashboard to record and recap congregation offering data for GKJ Arcawinangun.",
    description:
      "Dashboard internal untuk mencatat dan merekap persembahan mingguan. Data tersimpan di Supabase dan rekap mudah dibuka kembali.",
    description_en:
      "An internal dashboard to record weekly offerings. Data is stored in Supabase and recaps are easy to reopen.",
    role: "Full-Stack Developer",
    role_en: "Full-Stack Developer",
    tech_stack: ["Next.js", "TypeScript", "Supabase", "TailwindCSS"],
    demo_url: null,
    repo_url: null,
    cover_image: null,
    gallery: [],
    period: "Agustus – September 2026",
    is_published: true,
    sort_order: 1,
    created_at: "2026-09-30T08:00:00.000Z",
  },
  {
    id: "seed-cv-aneka-technic",
    slug: "cv-aneka-technic",
    title: "CV Aneka Technic — Website Profil",
    title_en: "CV Aneka Technic — Company Profile Website",
    summary:
      "Website profil perusahaan untuk memperkenalkan layanan dan pengalaman CV Aneka Technic.",
    summary_en:
      "A company profile website introducing the services and experience of CV Aneka Technic.",
    description:
      "Website satu halaman dengan navigasi anchor, bagian layanan, dan informasi kontak.",
    description_en:
      "A single-page website with anchor navigation, services, and contact information.",
    role: "Web Developer",
    role_en: "Web Developer",
    tech_stack: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
    demo_url: null,
    repo_url: null,
    cover_image: null,
    gallery: [],
    period: "Agustus – September 2026",
    is_published: true,
    sort_order: 2,
    created_at: "2026-09-20T08:00:00.000Z",
  },
  {
    id: "seed-gkj-website",
    slug: "gkj-arcawinangun-website",
    title: "GKJ Arcawinangun — Website Informasi Gereja",
    title_en: "GKJ Arcawinangun — Church Information Website",
    summary:
      "Website informasi gereja untuk menampilkan profil, jadwal kegiatan, dan pengumuman jemaat.",
    summary_en:
      "A church information website presenting the profile, event schedule, and congregation announcements.",
    description:
      "Website informasi gereja dengan tata letak bersih. Konten disimpan di Supabase agar mudah diperbarui.",
    description_en:
      "A church information website with a clean layout. Content is stored in Supabase for easy updates.",
    role: "Full-Stack Developer",
    role_en: "Full-Stack Developer",
    tech_stack: ["Next.js", "Supabase", "TailwindCSS"],
    demo_url: null,
    repo_url: null,
    cover_image: null,
    gallery: [],
    period: null,
    is_published: true,
    sort_order: 3,
    created_at: "2026-08-15T08:00:00.000Z",
  },
  {
    id: "seed-atma-hub",
    slug: "atma-hub-app",
    title: "Atma Hub App",
    title_en: "Atma Hub App",
    summary:
      "Aplikasi hub kampus untuk memusatkan informasi dan layanan mahasiswa.",
    summary_en:
      "A campus hub application that brings student information and services together.",
    description:
      "Aplikasi untuk memusatkan informasi kampus, dengan fokus pada navigasi dan tampilan yang konsisten.",
    description_en:
      "An app that brings campus information together, focused on navigation and a consistent interface.",
    role: "Front-End Developer",
    role_en: "Front-End Developer",
    tech_stack: ["React", "TypeScript", "TailwindCSS"],
    demo_url: null,
    repo_url: null,
    cover_image: null,
    gallery: [],
    period: null,
    is_published: true,
    sort_order: 4,
    created_at: "2025-11-01T08:00:00.000Z",
  },
  {
    id: "seed-gofit",
    slug: "gofit-uajy",
    title: "GoFit UAJY",
    title_en: "GoFit UAJY",
    summary:
      "Aplikasi kebugaran untuk mendukung aktivitas olahraga mahasiswa UAJY.",
    summary_en:
      "A fitness application supporting sports activities for UAJY students.",
    description:
      "Aplikasi kebugaran untuk lingkungan UAJY, fokus pada pencatatan aktivitas dan penyajian data sederhana.",
    description_en:
      "A fitness app for the UAJY community, focused on activity tracking and simple data presentation.",
    role: "Web Developer",
    role_en: "Web Developer",
    tech_stack: ["Laravel", "MySQL", "Bootstrap 5"],
    demo_url: null,
    repo_url: null,
    cover_image: null,
    gallery: [],
    period: null,
    is_published: true,
    sort_order: 5,
    created_at: "2025-06-01T08:00:00.000Z",
  },
  {
    id: "seed-grand-atma-hotel",
    slug: "grand-atma-hotel",
    title: "Grand Atma Hotel",
    title_en: "Grand Atma Hotel",
    summary:
      "Website profil hotel yang menampilkan informasi kamar dan fasilitas.",
    summary_en:
      "A hotel profile website presenting room and facility information.",
    description:
      "Website profil hotel dengan tata letak responsif untuk memperkenalkan kamar dan fasilitas.",
    description_en:
      "A hotel profile website with a responsive layout introducing rooms and facilities.",
    role: "Web Developer",
    role_en: "Web Developer",
    tech_stack: ["Laravel", "MySQL", "Bootstrap 5"],
    demo_url: null,
    repo_url: null,
    cover_image: null,
    gallery: [],
    period: null,
    is_published: true,
    sort_order: 6,
    created_at: "2025-02-01T08:00:00.000Z",
  },
];
