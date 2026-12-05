export interface ExperienceItem {
  id: string;
  year: string;
  role: string;
  company: string;
  program?: string;
  location: string;
  summary: string;
  keyContributions: string[];
  focusAreas: string[];
  skills: string[];
  isCurrent: boolean;
}

export const EXPERIENCE_HEADLINE = "Pengalaman & Dampak.";
export const EXPERIENCE_SUBTITLE =
  "Pengalaman langsung menjembatani kebutuhan operasional bisnis dan rekayasa perangkat lunak untuk memodernisasi alur kerja internal.";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "apex-maganghub",
    year: "2026 - Sekarang",
    role: "Business System Development",
    company: "PT. Apex Mitra Prima",
    program: "Maganghub",
    location: "Indonesia",
    summary:
      "Berkontribusi dalam pengembangan sistem bisnis perusahaan melalui program Maganghub, berfokus pada digitalisasi alur kerja SDM, pengembangan platform rekrutmen dan onboarding, pemantauan sistem internal, serta peningkatan usability UI/UX.",
    focusAreas: [
      "Sistem Open Hiring (Kawan Apex)",
      "Sistem Onboarding Karyawan",
      "Pemantauan & Manajemen Sistem (SatuPintu)",
      "Optimasi UI/UX",
      "Digitalisasi Proses Bisnis",
    ],
    keyContributions: [
      "Mengembangkan Kawan Apex Open Hiring & Recruitment System untuk menggantikan pencatatan spreadsheet manual dengan pipeline kandidat bertahap yang terintegrasi.",
      "Membangun Kawan Apex Employee Onboarding System untuk mendigitalisasi pengumpulan dokumen, daftar periksa kepatuhan, dan kesiapan karyawan baru sebelum hari pertama.",
      "Berkontribusi pada SatuPintu Kawan Apex untuk pengelolaan data karyawan terpusat, pelacakan operasional, dan pemantauan sistem internal.",
      "Mengoptimalkan tata letak UI/UX dashboard internal agar pekerjaan harian tim HR dan peninjau departemen menjadi lebih efisien.",
      "Menganalisis proses administrasi manual serta mendorong digitalisasi proses bisnis secara menyeluruh mulai dari tahap rekrutmen hingga onboarding.",
    ],
    skills: [
      "Sistem Open Hiring",
      "Employee Onboarding",
      "Pemantauan Sistem",
      "Optimasi UI/UX",
      "Digitalisasi Proses",
      "React & TypeScript",
      "Node.js & Express",
      "SQLite & Knex.js",
    ],
    isCurrent: true,
  },
  {
    id: "independent-web-dev",
    year: "2023 - Sekarang",
    role: "Business System & Web Developer",
    company: "Proyek Independen & Praktik Kreatif",
    location: "Remote / Indonesia",
    summary:
      "Merancang dan membangun aplikasi web modern, sistem penyaringan kandidat, undangan digital acara, serta aset komunikasi visual menggunakan Next.js, TypeScript, dan Tailwind CSS.",
    focusAreas: [
      "Aplikasi Web Full-Stack",
      "Sistem Penyaringan CV",
      "Undangan Digital Interaktif",
      "Desain Visual & Brand",
    ],
    keyContributions: [
      "Merancang aplikasi web responsif menggunakan Next.js App Router, TypeScript, dan animasi antarmuka modern.",
      "Mengembangkan konsep CV Screening & Candidate Filtering System untuk menstandarkan penyaringan kualifikasi pelamar.",
      "Membuat Digital Invitation – Aqiqah Sabian dengan tampilan interaktif mobile-first dan personalisasi nama tamu.",
      "Menghasilkan materi komunikasi visual mencakup kampanye rekrutmen, corporate branding, poster, dan visual edukasi keselamatan kerja.",
    ],
    skills: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS",
      "HTML5 & CSS3",
      "PostgreSQL & Prisma",
      "UI/UX & Desain Grafis",
    ],
    isCurrent: true,
  },
];
