"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-white/[0.06]"
    >
      {/* Subtle Top Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-[#D89A5B]/[0.07] blur-[140px]"
      />

      <div className="mx-auto max-w-6xl px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Name, Title & Key Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-[#7CE0D3]" />
              <span>Business System &amp; Web Developer</span>
              <span className="text-zinc-600">·</span>
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <MapPin className="h-3 w-3 text-[#D89A5B]" />
                Indonesia
              </span>
            </div>

            {/* Highlighted Full Name & Shortened Title */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Syahrul{" "}
                <span className="text-[#D89A5B]">Ramadhana</span>
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-zinc-200">
                Developer and IT Enthusiast
              </p>
            </div>

            {/* Concise Profile Summary */}
            <p className="text-base text-zinc-400 leading-relaxed max-w-xl">
              Experienced in building internal business systems, relational databases,
              and modern web applications—including the{" "}
              <a
                href="https://kawanapex.site"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-200 underline decoration-[#D89A5B]/60 underline-offset-4 hover:text-[#D89A5B] transition-colors"
              >
                Kawan Apex Open Hiring
              </a>{" "}
              and employee management ecosystem for{" "}
              <span className="text-zinc-200">PT. Apex Mitra Prima (Maganghub)</span>.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D89A5B] px-5 py-3 text-sm font-semibold text-[#0B0C10] hover:bg-[#E5AA6D] transition-colors"
              >
                <span>View Projects</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="https://kawanapex.site"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white hover:border-[#D89A5B]/60 hover:text-[#D89A5B] transition-colors"
              >
                <span>Visit kawanapex.site</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Scannable Key Profile Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.08]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block">
                  Experience
                </span>
                <span className="text-sm font-medium text-zinc-200 mt-0.5 block">
                  PT. Apex Mitra Prima
                </span>
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block">
                  Live Production
                </span>
                <a
                  href="https://kawanapex.site"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-[#7CE0D3] hover:underline mt-0.5 inline-flex items-center gap-1"
                >
                  <span>kawanapex.site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block">
                  Core Stack
                </span>
                <span className="text-sm font-medium text-zinc-200 mt-0.5 block">
                  Next.js · React · Node · SQL
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="surface-card p-3 max-w-sm mx-auto lg:ml-auto">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#181920]">
                <Image
                  src="/images/syahrul-portrait.jpg"
                  alt="Syahrul Ramadhana — Developer and IT Enthusiast"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0C10]/85 via-[#0B0C10]/30 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-white">Syahrul Ramadhana</div>
                    <div className="text-zinc-300 text-[11px]">
                      Developer &amp; IT Enthusiast
                    </div>
                  </div>
                  <span className="rounded-full bg-[#7CE0D3]/15 border border-[#7CE0D3]/40 px-2.5 py-0.5 font-mono text-[10px] text-[#7CE0D3]">
                    Available
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
