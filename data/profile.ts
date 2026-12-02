import type { Localized } from "@/lib/types";

export const profile = {
  name: "Jean Alexsander Caesar",
  initials: "JC",
  role: {
    id: "Web Developer (Full-Stack)",
    en: "Web Developer (Full-Stack)",
  },
  summary: [
    {
      id: "Lulusan Informatika UAJY (IPK 3,47). Fokus saya membangun website full-stack dengan Next.js, React, TypeScript, dan Supabase.",
      en: "Informatics graduate from UAJY (GPA 3.47). I focus on full-stack web development with Next.js, React, TypeScript, and Supabase.",
    },
  ] satisfies Localized[],
  stats: {
    gpa: 3.47,
    projects: 6,
    experience: 3,
    certifications: 3,
  },
};

export type ExperienceType = "work" | "internship" | "activity";

export type ExperienceItem = {
  id: string;
  type: ExperienceType;
  role: Localized;
  organization: string;
  period: Localized;
  description: Localized;
  tags: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: "smk-mardikenya",
    type: "work",
    role: {
      id: "Full-Stack Web Developer",
      en: "Full-Stack Web Developer",
    },
    organization: "SMK Mardikenya Purwokerto",
    period: {
      id: "Juni – Oktober 2025",
      en: "June – October 2025",
    },
    description: {
      id: "Membangun sistem penjadwalan sekolah dengan algoritma genetika.",
      en: "Built a school scheduling system using a genetic algorithm.",
    },
    tags: ["Algoritma Genetika", "Sistem Penjadwalan"],
  },
  {
    id: "unika-atma-jaya",
    type: "internship",
    role: {
      id: "Magang UI/UX Designer",
      en: "UI/UX Design Intern",
    },
    organization: "Universitas Katolik Indonesia Atma Jaya",
    period: {
      id: "Januari – Februari 2025",
      en: "January – February 2025",
    },
    description: {
      id: "Merancang antarmuka responsif dan alur pengguna untuk kebutuhan kampus.",
      en: "Designed responsive interfaces and user flows for campus needs.",
    },
    tags: ["Figma", "UI/UX", "Responsif"],
  },
  {
    id: "bebras",
    type: "activity",
    role: {
      id: "Asisten Lapangan",
      en: "Field Assistant",
    },
    organization: "Bebras Computational Thinking Challenge",
    period: {
      id: "November 2023",
      en: "November 2023",
    },
    description: {
      id: "Mendampingi peserta dan membantu persiapan teknis acara.",
      en: "Assisted participants and supported event preparation.",
    },
    tags: ["Computational Thinking", "Event"],
  },
];

export const education = {
  degree: {
    id: "Sarjana Informatika",
    en: "Bachelor of Informatics",
  } satisfies Localized,
  school: "Universitas Atma Jaya Yogyakarta",
  faculty: {
    id: "Fakultas Teknologi Industri",
    en: "Faculty of Industrial Technology",
  } satisfies Localized,
  period: {
    id: "Agustus 2021 – November 2025",
    en: "August 2021 – November 2025",
  } satisfies Localized,
  gpa: {
    id: "3,47 / 4,00",
    en: "3.47 / 4.00",
  } satisfies Localized,
  courses: [
    {
      id: "Algoritma dan Struktur Data",
      en: "Algorithms and Data Structures",
    },
    { id: "Basis Data", en: "Databases" },
    { id: "Pemrograman Web", en: "Web Programming" },
    { id: "Rekayasa Perangkat Lunak", en: "Software Engineering" },
    { id: "Jaringan Komputer", en: "Computer Networks" },
    {
      id: "Interaksi Manusia dan Komputer",
      en: "Human-Computer Interaction",
    },
  ] satisfies Localized[],
};

export type SkillGroupKey = "languages" | "frameworks" | "databases" | "tools";

export const skillGroups: { key: SkillGroupKey; items: string[] }[] = [
  {
    key: "languages",
    items: ["C", "HTML/CSS", "JavaScript/TypeScript", "PHP"],
  },
  {
    key: "frameworks",
    items: [
      "Next.js",
      "React.js",
      "Laravel",
      "TailwindCSS",
      "Bootstrap 5",
      "Framer Motion",
    ],
  },
  {
    key: "databases",
    items: ["MySQL", "Supabase (PostgreSQL)"],
  },
  {
    key: "tools",
    items: [
      "Figma",
      "VS Code",
      "GitHub",
      "Canva",
      "Google Workspace",
      "Microsoft Office",
      "Tableau",
    ],
  },
];

export const certifications = [
  {
    title: "HTML, CSS & JavaScript",
    issuer: "Udemy",
    period: { id: "Juli 2026", en: "July 2026" } satisfies Localized,
  },
  {
    title: "Figma UI UX Design Essentials",
    issuer: "Udemy",
    period: { id: "Juli 2026", en: "July 2026" } satisfies Localized,
  },
  {
    title: "Belajar Pemrograman dengan C",
    issuer: "Dicoding",
    period: { id: "April 2023", en: "April 2023" } satisfies Localized,
  },
];

export const spokenLanguages = [
  {
    name: { id: "Indonesia", en: "Indonesian" } satisfies Localized,
    level: "native" as const,
  },
  {
    name: { id: "Inggris", en: "English" } satisfies Localized,
    level: "professional" as const,
  },
];
