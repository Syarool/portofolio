"use client";

import React from "react";
import Image from "next/image";
import { Project } from "@/data/projects";

export default function ProjectThumbnail({
  theme,
  title,
  accentColor,
  previewImage,
  liveUrl,
  compact = false,
}: {
  theme: Project["thumbnailTheme"];
  title: string;
  accentColor: string;
  previewImage?: string;
  liveUrl?: string | null;
  compact?: boolean;
}) {
  // Pratinjau Landing Page Asli (kawanapex.site, undangan-sabian-aqiqah.vercel.app)
  if (previewImage) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0C10] ${
          compact ? "aspect-[16/10]" : "aspect-[16/9]"
        }`}
      >
        <Image
          src={previewImage}
          alt={`Pratinjau landing page ${title}`}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#121318]/80 to-transparent" />
        {liveUrl && (
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B0C10]/85 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[11px] text-[#7CE0D3]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7CE0D3]" />
            <span>{liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
          </div>
        )}
      </div>
    );
  }

  // Pratinjau Arsitektur Konseptual untuk Proyek Internal / Privat
  return (
    <div
      className={`relative w-full overflow-hidden border-b border-white/[0.08] bg-[#0E0F14] p-5 flex flex-col justify-between select-none ${
        compact ? "aspect-[16/10]" : "aspect-[16/9]"
      }`}
    >
      <div
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: accentColor }}
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span className="uppercase tracking-wider">{theme.replace("-", " ")}</span>
        <span
          className="rounded-md px-2 py-0.5 text-[10px] font-medium"
          style={{
            color: accentColor,
            backgroundColor: `${accentColor}15`,
          }}
        >
          Arsitektur Sistem
        </span>
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center pt-2">
        {theme === "onboarding" && (
          <div className="w-full max-w-sm space-y-2 text-xs">
            {[
              { label: "01. Verifikasi Identitas & Pajak", done: true },
              { label: "02. Checklist Kepatuhan Digital", done: true },
              { label: "03. Persetujuan Kesiapan Kerja", done: false },
            ].map((step, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#14161D] px-3 py-2"
              >
                <span className="text-zinc-200 truncate text-xs">{step.label}</span>
                <span
                  className="font-mono text-[10px] px-2 py-0.5 rounded"
                  style={{
                    color: step.done ? "#0B0C10" : accentColor,
                    backgroundColor: step.done ? accentColor : "transparent",
                    border: `1px solid ${accentColor}66`,
                  }}
                >
                  {step.done ? "Selesai" : "Menunggu"}
                </span>
              </div>
            ))}
          </div>
        )}

        {theme === "satupintu" && (
          <div className="w-full max-w-sm grid grid-cols-12 gap-2.5">
            <div className="col-span-4 rounded-lg border border-white/[0.08] bg-[#14161D] p-2.5 space-y-2">
              <div className="h-2.5 w-full rounded bg-[#E8B059]/75" />
              <div className="h-2 w-4/5 rounded bg-white/15" />
              <div className="h-2 w-3/4 rounded bg-white/10" />
              <div className="h-2 w-5/6 rounded bg-white/10" />
            </div>
            <div className="col-span-8 rounded-lg border border-white/[0.08] bg-[#14161D] p-2.5 space-y-2.5">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-[#E8B059] font-semibold">SatuPintu Hub</span>
                <span className="text-[#7CE0D3]">Pemantauan</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-9 rounded bg-[#0B0C10] border border-white/[0.06] p-1.5">
                  <div className="h-1.5 w-8 rounded bg-[#E8B059]" />
                </div>
                <div className="h-9 rounded bg-[#0B0C10] border border-white/[0.06] p-1.5">
                  <div className="h-1.5 w-6 rounded bg-[#7CE0D3]" />
                </div>
                <div className="h-9 rounded bg-[#0B0C10] border border-white/[0.06] p-1.5">
                  <div className="h-1.5 w-10 rounded bg-white/40" />
                </div>
              </div>
            </div>
          </div>
        )}

        {theme === "cv-screening" && (
          <div className="w-full max-w-sm flex items-center gap-3 text-[11px]">
            <div className="w-1/3 rounded-lg border border-[#A78BFA]/35 bg-[#14161D] p-2.5 space-y-1.5">
              <div className="font-mono text-[9px] text-[#A78BFA] font-semibold">
                CV_PELAMAR.PDF
              </div>
              <div className="h-1.5 w-full rounded bg-white/20" />
              <div className="h-1.5 w-4/5 rounded bg-white/15" />
              <div className="h-1.5 w-full rounded bg-white/15" />
            </div>
            <div className="text-[#A78BFA] font-mono">→</div>
            <div className="flex-1 rounded-lg border border-white/[0.08] bg-[#14161D] p-2.5 space-y-2">
              <div className="flex justify-between font-mono text-[10px]">
                <span className="text-zinc-200">Kecocokan Kualifikasi</span>
                <span className="text-[#A78BFA]">Terseleksi</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#0B0C10] overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-[#A78BFA]" />
              </div>
            </div>
          </div>
        )}

        {theme === "aqiqah-sabian" && (
          <div className="w-56 rounded-xl border border-[#6EE7B7]/35 bg-[#14161D] p-4 text-center space-y-2">
            <div className="font-mono text-[10px] tracking-widest text-[#6EE7B7] uppercase">
              Undangan Digital
            </div>
            <div className="text-lg font-semibold text-white">Aqiqah Sabian</div>
            <div className="flex justify-center gap-2 pt-1 font-mono text-[10px] text-zinc-400">
              <span className="rounded border border-white/10 px-2 py-0.5">Jadwal</span>
              <span className="rounded border border-white/10 px-2 py-0.5">Peta</span>
              <span className="rounded border border-white/10 px-2 py-0.5">Doa</span>
            </div>
          </div>
        )}

        {theme === "portfolio" && (
          <div className="w-full max-w-sm rounded-xl border border-white/[0.08] bg-[#14161D] p-4 flex items-center justify-between">
            <div className="space-y-1">
              <div className="font-mono text-[10px] text-[#F59E0B]">
                PORTOFOLIO PRIBADI
              </div>
              <div className="text-base font-semibold text-white">
                Syahrul Ramadhana
              </div>
              <div className="text-xs text-zinc-400">Next.js · TypeScript · Tailwind</div>
            </div>
            <span className="rounded-full bg-[#F59E0B]/15 px-2.5 py-1 font-mono text-[10px] text-[#F59E0B]">
              Live
            </span>
          </div>
        )}

        {theme === "hiring" && (
          <div className="text-xs font-mono text-zinc-400">
            Alur Rekrutmen &amp; Open Hiring
          </div>
        )}
      </div>
    </div>
  );
}
