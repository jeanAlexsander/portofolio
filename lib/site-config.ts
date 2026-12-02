export const siteConfig = {
  name: "Jean Alexsander Caesar",
  shortName: "Jean Caesar",
  initials: "JC",
  email: "jeanalexsander183@gmail.com",
  /**
   * Isi dengan nomor WhatsApp format internasional tanpa spasi, contoh "+6281234567890".
   * Selama null, tautan WhatsApp tidak ditampilkan.
   */
  phone: "+6282223506567" as string | null,
  /** Versi nomor yang enak dibaca. Hanya dipakai untuk tampilan. */
  phoneDisplay: "+62 822-2350-6567",
  linkedin: "https://www.linkedin.com/in/jeanalexsandercaesar/",
  /** Teks tautan LinkedIn tanpa protokol, untuk ditampilkan. */
  linkedinLabel: "linkedin.com/in/jeanalexsandercaesar",
  github: "https://github.com/jeanAlexsander",
  /** Teks tautan GitHub tanpa protokol, untuk ditampilkan. */
  githubLabel: "github.com/jeanAlexsander",
  /** Halaman CV yang bisa dicetak. Ganti ke "/cv/Jean-Alexsander-Caesar-CV.pdf" setelah PDF asli tersedia. */
  cvPath: "/cv",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  role: {
    id: "Web Developer (Full-Stack)",
    en: "Web Developer (Full-Stack)",
  },
} as const;

export function whatsappLink(message: string) {
  if (!siteConfig.phone) return null;
  const digits = siteConfig.phone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
