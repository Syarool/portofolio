export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  summary: string;
  items: {
    name: string;
    detail: string;
    level: string;
  }[];
}

export const SKILLS_HEADLINE = "Keahlian & Teknologi.";
export const SKILLS_SUBTITLE =
  "Perpaduan terstruktur antara pengembangan full-stack, pemodelan basis data relasional, perancangan UI/UX yang berfokus pada pengguna, dan alur kerja pengembangan modern.";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    code: "01",
    title: "Frontend Development",
    summary: "Membangun antarmuka web yang responsif, interaktif, dan type-safe.",
    items: [
      { name: "Next.js", detail: "App Router, SSR/SSG, Server & Client Components", level: "Inti" },
      { name: "React", detail: "Sistem komponen modular & modern hooks", level: "Mahir" },
      { name: "TypeScript", detail: "Keamanan tipe end-to-end & struktur kode bersih", level: "Mahir" },
      { name: "Tailwind CSS", detail: "Utilitas desain konsisten & layout responsif", level: "Mahir" },
      { name: "Framer Motion", detail: "Animasi transisi, parallax & mikro-interaksi", level: "Terampil" },
      { name: "JavaScript (ES6+)", detail: "Manipulasi DOM asinkron, browser API & manajemen state", level: "Mahir" },
    ],
  },
  {
    id: "backend",
    code: "02",
    title: "Backend Development",
    summary: "Merancang API yang andal, alur autentikasi, dan logika bisnis server.",
    items: [
      { name: "Node.js", detail: "Runtime JavaScript sisi server & layanan REST", level: "Terampil" },
      { name: "Express.js", detail: "Routing API modular, middleware & validasi input", level: "Terampil" },
      { name: "Next.js API / Actions", detail: "Endpoint full-stack terintegrasi & server handlers", level: "Terampil" },
      { name: "Arsitektur REST API", detail: "Kontrak endpoint terstruktur, penanganan error & alur CRUD", level: "Terampil" },
      { name: "Autentikasi & RBAC", detail: "Hak akses berbasis peran untuk HR & admin", level: "Terapan" },
    ],
  },
  {
    id: "database",
    code: "03",
    title: "Manajemen Basis Data",
    summary: "Menyusun skema relasional terstruktur, migrasi, dan alur data yang konsisten.",
    items: [
      { name: "PostgreSQL", detail: "Pemodelan relasional, constraint & kueri terstruktur", level: "Terampil" },
      { name: "SQLite", detail: "Penyimpanan relasional ringan untuk sistem internal", level: "Terampil" },
      { name: "Knex.js", detail: "SQL query builder, migrasi skema & seeding data", level: "Terampil" },
      { name: "Prisma ORM", detail: "Pemodelan basis data type-safe & kueri klien", level: "Terampil" },
      { name: "SQL", detail: "Join tabel, indexing, filtering & kueri pelaporan", level: "Terampil" },
    ],
  },
  {
    id: "ui-ux",
    code: "04",
    title: "Desain UI/UX",
    summary: "Menerjemahkan proses operasional yang kompleks menjadi alur pengguna yang jelas.",
    items: [
      { name: "Figma", detail: "Wireframing, library komponen & prototipe visual", level: "Mahir" },
      { name: "Optimasi UI Sistem", detail: "Meningkatkan kemudahan pakai dashboard operasional internal", level: "Terapan" },
      { name: "Desain Visual & Branding", detail: "Poster, materi kampanye & aset visual perusahaan", level: "Terampil" },
      { name: "Pemetaan Alur Pengguna", detail: "Menyederhanakan tahapan rekrutmen dan onboarding", level: "Terapan" },
    ],
  },
  {
    id: "tools",
    code: "05",
    title: "Perangkat Pengembangan",
    summary: "Perangkat kerja harian untuk kontrol versi, debugging, bundling, dan deployment.",
    items: [
      { name: "Git & GitHub", detail: "Branching, histori commit rapi & manajemen repositori", level: "Terampil" },
      { name: "VS Code", detail: "Lingkungan pengembangan utama TypeScript & Next.js", level: "Harian" },
      { name: "Vite", detail: "Build tooling frontend yang cepat untuk aplikasi React", level: "Terampil" },
      { name: "Postman", detail: "Pengujian endpoint API & verifikasi payload", level: "Terampil" },
      { name: "Vercel", detail: "Production build, preview otomatis & deployment cloud", level: "Terampil" },
    ],
  },
];
