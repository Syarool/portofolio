export type ProjectStatus =
  | "Produksi (Internal)"
  | "Live"
  | "Selesai"
  | "Dalam Pengembangan";

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  featured: boolean;
  period: string;
  companyOrContext: string;
  previewImage?: string;
  thumbnailTheme:
    | "hiring"
    | "onboarding"
    | "satupintu"
    | "cv-screening"
    | "aqiqah-sabian"
    | "portfolio";
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  solutionOverview: string;
  keyFeatures: string[];
  techStack: {
    frontend: string[];
    backend: string[];
    database: string[];
    tooling: string[];
  };
  tags: string[];
  liveDemoUrl: string | null;
  githubUrl: string | null;
  accentColor: string;
}

export const PROJECTS: Project[] = [
  {
    id: "kawan-apex-hiring",
    slug: "kawan-apex-open-hiring",
    title: "Kawan Apex – Open Hiring & Recruitment System",
    subtitle: "Platform Rekrutmen & Pelacakan Pelamar Terintegrasi",
    category: "Sistem Bisnis",
    status: "Live",
    featured: true,
    period: "2026",
    companyOrContext: "PT. Apex Mitra Prima (Maganghub)",
    previewImage: "/images/kawanapex-landing.png",
    thumbnailTheme: "hiring",
    shortDescription:
      "Platform rekrutmen resmi (kawanapex.site) yang dibangun untuk mendigitalisasi publikasi lowongan, pendaftaran kandidat, tahapan seleksi, dan evaluasi tim HR di PT. Apex Mitra Prima.",
    fullDescription:
      "Kawan Apex Open Hiring (aktif di kawanapex.site) merupakan portal karier publik dan sistem pelacakan pelamar yang dikembangkan dalam program Business System Development Maganghub di PT. Apex Mitra Prima. Sistem ini menghubungkan pelamar langsung ke alur kerja HR internal secara transparan dan terstruktur.",
    problemStatement:
      "Proses rekrutmen sebelumnya masih mengandalkan lampiran email terpisah, spreadsheet manual, dan pembaruan lewat chat sehingga pelacakan kandidat lambat serta rawan terlewat.",
    solutionOverview:
      "Membangun platform rekrutmen full-stack dengan portal karier publik yang responsif serta dashboard HR internal untuk mengelola tahapan seleksi, catatan evaluasi, dan penyimpanan basis data otomatis.",
    keyFeatures: [
      "Portal Karier Publik dengan informasi lowongan terstruktur dan pendaftaran online yang ringkas",
      "Pipeline Seleksi Bertahap (Lamaran Masuk, Screening, Interview, Review Akhir, Diterima)",
      "Tampilan evaluasi untuk HR dan Hiring Manager lengkap dengan riwayat status kandidat",
      "Validasi otomatis untuk kelengkapan profil kandidat dan dokumen CV yang diunggah",
      "Pengaturan hak akses berbasis peran bagi tim HR dan peninjau tiap departemen",
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      backend: ["Node.js", "Express.js", "REST API"],
      database: ["SQLite", "Knex.js"],
      tooling: ["Git", "Figma", "VS Code"],
    },
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "SQLite", "Knex.js"],
    liveDemoUrl: "https://kawanapex.site",
    githubUrl: null,
    accentColor: "#D89A5B",
  },
  {
    id: "kawan-apex-onboarding",
    slug: "kawan-apex-employee-onboarding",
    title: "Kawan Apex – Employee Onboarding System",
    subtitle: "Portal Transisi & Verifikasi Kepatuhan Karyawan Baru Tanpa Kertas",
    category: "Sistem Bisnis",
    status: "Live",
    featured: true,
    period: "2026",
    companyOrContext: "PT. Apex Mitra Prima (Maganghub)",
    previewImage: "/images/kawanapex-onboarding.png",
    thumbnailTheme: "onboarding",
    shortDescription:
      "Ekosistem onboarding digital 15 tahap pada kawanapex.site yang mengotomatiskan pengumpulan dokumen karyawan baru, daftar periksa kepatuhan, serta kesiapan sebelum hari pertama kerja.",
    fullDescription:
      "Dirancang sebagai kelanjutan langsung dari ekosistem Kawan Apex (kawanapex.site), Employee Onboarding System mengubah transisi kandidat yang diterima menjadi karyawan aktif melalui portal mandiri 15 tahap yang terpandu dan transparan.",
    problemStatement:
      "Karyawan baru sebelumnya harus mengurus dokumen fisik berulang kali, melalui verifikasi identitas/pajak manual antar divisi, serta menghadapi ketidakjelasan progres menjelang hari mulai kerja.",
    solutionOverview:
      "Mengembangkan alur onboarding digital bertahap yang terintegrasi di kawanapex.site dengan basis data relasional terstruktur agar tim HR dapat memverifikasi dokumen, status MCU/SBT, dan kesiapan secara real time.",
    keyFeatures: [
      "Alur panduan 15 tahap rekrutmen hingga onboarding (Pendaftaran, Training, Offering, MCU, SBT)",
      "Unggah dokumen digital dan verifikasi HR untuk data identitas, medis, dan administrasi",
      "Pelacakan progres otomatis mulai dari persetujuan penawaran hingga siap bertugas",
      "Rekam data inisialisasi karyawan yang terhubung langsung dengan data hasil rekrutmen",
      "Antarmuka responsif dan jelas untuk meminimalkan kebingungan kandidat",
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      backend: ["Node.js", "Express.js", "REST API"],
      database: ["SQLite", "Knex.js"],
      tooling: ["Git", "Figma", "Postman"],
    },
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "SQLite", "Knex.js"],
    liveDemoUrl: "https://kawanapex.site",
    githubUrl: null,
    accentColor: "#7CE0D3",
  },
  {
    id: "cv-screening-system",
    slug: "cv-screening-candidate-filtering",
    title: "CV Screening & Candidate Filtering System",
    subtitle: "Sistem Tolok Ukur Kualifikasi & Penyaringan CV Otomatis",
    category: "Analisis Sistem & Otomasi",
    status: "Selesai",
    featured: true,
    period: "2025",
    companyOrContext: "Optimasi Proses Human Capital",
    thumbnailTheme: "cv-screening",
    shortDescription:
      "Sistem penyaringan digital untuk memetakan, mengevaluasi, dan menyeleksi CV kandidat berdasarkan kesesuaian kualifikasi, latar belakang pendidikan, dan pengalaman kerja.",
    fullDescription:
      "Dibangun untuk mempercepat penyaringan awal pelamar, sistem ini mengekstrak atribut kualifikasi penting dari CV yang masuk serta mencocokkannya dengan kriteria lowongan agar tim rekrutmen dapat lebih cepat memprioritaskan kandidat terbaik.",
    problemStatement:
      "Peninjauan manual terhadap jumlah CV yang banyak menimbulkan kelelahan saat screening, penilaian yang tidak seragam, dan hambatan waktu dalam menyusun daftar kandidat pendek.",
    solutionOverview:
      "Membuat parser kualifikasi berbasis aturan dan dashboard penyaringan kandidat yang mengelompokkan resume berdasarkan keahlian, tingkat pendidikan, serta masa pengalaman yang relevan.",
    keyFeatures: [
      "Ekstraksi dan penataan otomatis metadata kualifikasi pelamar",
      "Penyaringan multi-kriteria berdasarkan pendidikan, lama pengalaman, dan keahlian utama",
      "Daftar periksa pencocokan kualifikasi untuk mempercepat penyusunan shortlist HR",
      "Tabel perbandingan kandidat berdampingan yang ringkas dan mudah ditinjau",
    ],
    techStack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
      backend: ["Node.js", "Next.js API", "Document Parsing"],
      database: ["PostgreSQL", "Prisma"],
      tooling: ["Git", "VS Code", "Figma"],
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Filtering"],
    liveDemoUrl: null,
    githubUrl: null,
    accentColor: "#A78BFA",
  },
  {
    id: "digital-invitation-aqiqah-sabian",
    slug: "digital-invitation-aqiqah-sabian",
    title: "Digital Invitation – Aqiqah Sabian",
    subtitle: "Undangan Digital Acara Interaktif Berbasis Web Mobile-First",
    category: "Pengalaman Web",
    status: "Live",
    featured: true,
    period: "2026",
    companyOrContext: "Desain & Pengembangan Web Acara",
    previewImage: "/images/aqiqah-sabian-landing.png",
    thumbnailTheme: "aqiqah-sabian",
    shortDescription:
      "Website undangan digital Aqiqah yang responsif dan interaktif (undangan-sabian-aqiqah.vercel.app) lengkap dengan sampul beranimasi, hitung mundur waktu acara, peta Google Maps, dan sapaan nama tamu.",
    fullDescription:
      "Undangan acara digital khusus untuk Tasyakuran Aqiqah Sabian Khabumi Adhinawa. Dirancang dengan visual langit & planet bertema antariksa, dukungan tema gelap/terang otomatis, hitung mundur real time, navigasi peta instan, dan tombol berbagi ke WhatsApp.",
    problemStatement:
      "Undangan cetak konvensional bersifat statis, mahal untuk dibagikan kepada kerabat jauh, serta tidak mendukung personalisasi nama tamu maupun navigasi peta satu klik.",
    solutionOverview:
      "Merancang dan membangun web app undangan digital yang ringan dan mobile-first dengan animasi langit mengambang, pembacaan nama tamu melalui parameter URL, integrasi Google Maps/Calendar, dan fitur bagikan WhatsApp.",
    keyFeatures: [
      "Personalisasi nama tamu undangan langsung melalui parameter hash URL",
      "Sampul antariksa beranimasi dengan tombol interaktif 'Buka Undangan'",
      "Hitung mundur waktu acara, kartu detail jadwal, integrasi Google Maps & Google Calendar",
      "Tombol bagikan via WhatsApp satu klik dan dukungan mode terang/gelap adaptif",
    ],
    techStack: {
      frontend: ["HTML5", "CSS3 Animations", "JavaScript (Vanilla)", "Google Fonts"],
      backend: ["Static Web Hosting"],
      database: ["URL / Client-Side State"],
      tooling: ["Vercel", "Figma", "VS Code"],
    },
    tags: ["HTML5", "CSS3", "JavaScript", "Parallax UI", "Vercel"],
    liveDemoUrl: "https://undangan-sabian-aqiqah.vercel.app/",
    githubUrl: null,
    accentColor: "#6EE7B7",
  },
];
