"use client";

import React, { useState } from "react";
import Image from "next/image";
import RevealOnScroll from "../animations/RevealOnScroll";
import { Code2, Database, Layers, Layout, RefreshCw } from "lucide-react";

const PILLARS = [
  {
    icon: Layers,
    title: "Business Systems",
    text: "Digitizing recruitment, onboarding, and employee workflows.",
  },
  {
    icon: Code2,
    title: "Web Engineering",
    text: "Full-stack web applications with Next.js, React, and TypeScript.",
  },
  {
    icon: Database,
    title: "Database Design",
    text: "Structured relational schemas across PostgreSQL and SQLite.",
  },
  {
    icon: Layout,
    title: "UI/UX Craft",
    text: "Clear, user-centered interfaces tailored for daily productivity.",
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
              01 · About Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Profile &amp; Background
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Portrait Card */}
          <div className="lg:col-span-4">
            <div className="surface-card p-3 max-w-sm">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#181920]">
                <Image
                  src={
                    altPhoto
                      ? "/images/syahrul-portrait-side.jpg"
                      : "/images/syahrul-portrait.jpg"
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
                  title="Switch photo"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{altPhoto ? "2 / 2" : "1 / 2"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Narrative & 4 Disciplines */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <p>
                I am{" "}
                <span className="font-semibold text-white">
                  Syahrul Ramadhana
                </span>
                , a Developer and IT Enthusiast focused on building reliable
                digital products that connect business logic, clean database
                architecture, and practical user experiences.
              </p>
              <p className="text-zinc-400">
                During my Business System Development internship at{" "}
                <span className="text-[#D89A5B] font-medium">
                  PT. Apex Mitra Prima (Maganghub)
                </span>
                , I helped build and refine internal operational systems—including{" "}
                <a
                  href="https://kawanapex.site"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-200 underline decoration-white/25 hover:text-[#D89A5B]"
                >
                  Kawan Apex Open Hiring (kawanapex.site)
                </a>
                , Employee Onboarding, and SatuPintu Kawan Apex—streamlining
                hiring workflows, database records, and UI/UX usability.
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
