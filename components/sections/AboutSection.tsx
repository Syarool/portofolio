"use client";

import React, { useState } from "react";
import Image from "next/image";
import RevealOnScroll from "../animations/RevealOnScroll";
import { Code2, Database, Layers, Layout, RefreshCw } from "lucide-react";

const PILLARS = [
  {
    icon: Layers,
    title: "Sistem Bisnis",
    text: "Digitalisasi proses rekrutmen, onboarding, dan alur kerja karyawan.",
  },
  {
    icon: Code2,
    title: "Pengembangan Web",
    text: "Aplikasi web full-stack menggunakan Next.js, React, dan TypeScript.",
  },
  {
    icon: Database,
    title: "Desain Basis Data",
    text: "Perancangan skema relasional terstruktur pada PostgreSQL dan SQLite.",
  },
  {
    icon: Layout,
    title: "Desain UI/UX",
    text: "Antarmuka yang jelas dan berfokus pada kemudahan penggunaan sehari-hari.",
  },
];

export default function AboutSection() {
  const [altPhoto, setAltPhoto] = useState(false);

  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-[#0B0C10] text-[#F4F4F5] border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <RevealOnScroll direction="up">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D89A5B]">
              01 · Tentang Saya
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Profil &amp; Latar Belakang
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Foto Profil */}
          <div className="lg:col-span-4">
            <div className="surface-card p-3 max-w-sm">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#181920]">
                <Image
                  src={
                    altPhoto
                      ? "/images/syahrul-portrait.jpg"
                      : "/images/syahrul-portrait-side.jpg"
                  }
                  alt="Syahrul Ramadhana — Developer and IT Enthusiast"
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() => setAltPhoto((prev) => !prev)}
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B0C10]/75 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono text-zinc-200 hover:border-[#D89A5B] hover:text-[#D89A5B] transition-colors cursor-pointer"
                  title="Ganti foto"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{altPhoto ? "2 / 2" : "1 / 2"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Narasi & 4 Pilar Keahlian */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <p>
                Saya adalah{" "}
                <span className="font-semibold text-white">
                  Syahrul Ramadhana
                </span>
                , seorang Developer and IT Enthusiast yang berfokus membangun
                produk digital yang menghubungkan logika bisnis, arsitektur
                basis data yang rapi, dan pengalaman pengguna yang praktis.
              </p>
              <p className="text-zinc-400">
                Melalui pengalaman sebagai Business System Development di{" "}
                <span className="text-[#D89A5B] font-medium">
                  PT. Apex Mitra Prima (Program Maganghub)
                </span>
                , saya turut merancang dan membangun sistem operasional internal—mulai
                dari{" "}
                <a
                  href="https://kawanapex.site"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-200 underline decoration-white/25 hover:text-[#D89A5B]"
                >
                  Kawan Apex Open Hiring (kawanapex.site)
                </a>
                , Employee Onboarding, hingga SatuPintu Kawan Apex—guna mempercepat
                alur rekrutmen, pengelolaan data, dan kenyamanan UI/UX pengguna.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="surface-card p-5 space-y-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D89A5B]/10 text-[#D89A5B]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-sm font-semibold text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
