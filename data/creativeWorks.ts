export type CreativeCategory =
  | "Semua"
  | "Desain Poster"
  | "Kampanye Rekrutmen"
  | "Keselamatan Kerja"
  | "Corporate Branding"
  | "Desain Event";

export interface CreativeWorkItem {
  id: string;
  title: string;
  category: Exclude<CreativeCategory, "Semua">;
  year: string;
  description: string;
  context: string;
  tools: string[];
  palette: [string, string, string];
  motif: "poster" | "recruitment" | "safety" | "branding" | "event";
}

export const CREATIVE_CATEGORIES: CreativeCategory[] = [
  "Semua",
  "Desain Poster",
  "Kampanye Rekrutmen",
  "Keselamatan Kerja",
  "Corporate Branding",
  "Desain Event",
];

export const CREATIVE_WORKS: CreativeWorkItem[] = [
  {
    id: "cw-recruitment-campaign",
    title: "Kawan Apex — Seri Visual Open Hiring",
    category: "Kampanye Rekrutmen",
    year: "2026",
    context: "Kampanye Rekrutmen PT. Apex Mitra Prima",
    description:
      "Rangkaian visual pengumuman lowongan kerja dan kartu highlight posisi yang dirancang agar mudah dipahami kandidat sekaligus mencerminkan identitas korporat modern.",
    tools: ["Figma", "Hierarki Visual", "Tipografi"],
    palette: ["#10100F", "#D89A5B", "#F5F1E8"],
    motif: "recruitment",
  },
  {
    id: "cw-safety-awareness",
    title: "Poster Keselamatan Kerja & Edukasi K3 (HSE)",
    category: "Keselamatan Kerja",
    year: "2026",
    context: "Komunikasi Keselamatan Operasional",
    description:
      "Desain poster pengingat K3 dan papan informasi digital berkontras tinggi yang dibuat untuk keterbacaan cepat, kesadaran potensi bahaya, dan kepatuhan keselamatan harian.",
    tools: ["Figma", "Ikonografi", "Sistem Grid"],
    palette: ["#161513", "#F59E0B", "#EF4444"],
    motif: "safety",
  },
  {
    id: "cw-corporate-branding",
    title: "Kit Identitas Visual & Sistem Internal Perusahaan",
    category: "Corporate Branding",
    year: "2026",
    context: "Ekosistem Digital PT. Apex Mitra Prima",
    description:
      "Bahasa visual terpadu, ikonografi badge, palet warna antarmuka, dan templat presentasi UI yang menyelaraskan tampilan portal internal Kawan Apex dan SatuPintu.",
    tools: ["Figma", "Design Tokens", "Identitas Brand"],
    palette: ["#141418", "#7CE0D3", "#F5F1E8"],
    motif: "branding",
  },
  {
    id: "cw-poster-design",
    title: "Poster Eksplorasi Editorial & Teknologi",
    category: "Desain Poster",
    year: "2025 - 2026",
    context: "Eksplorasi Visual & Tata Letak",
    description:
      "Poster grafis eksperimental yang memadukan sistem grid modular modern, tipografi tegas, dan kontras mode gelap yang atmosferik.",
    tools: ["Figma", "Tipografi", "Layout Grid"],
    palette: ["#0F0D18", "#A78BFA", "#F5F1E8"],
    motif: "poster",
  },
  {
    id: "cw-event-design",
    title: "Visual Utama Acara & Rangkaian Undangan Digital",
    category: "Desain Event",
    year: "2026",
    context: "Acara Komunitas & Momen Spesial",
    description:
      "Banner digital khusus, kartu undangan interaktif, dan identitas visual acara termasuk materi visual perayaan untuk Tasyakuran Aqiqah Sabian.",
    tools: ["Figma", "Ilustrasi", "Layout Web"],
    palette: ["#101816", "#6EE7B7", "#F5F1E8"],
    motif: "event",
  },
];
