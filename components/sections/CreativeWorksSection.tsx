"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CREATIVE_CATEGORIES,
  CREATIVE_WORKS,
  CreativeCategory,
  CreativeWorkItem,
} from "@/data/creativeWorks";
import RevealOnScroll from "../animations/RevealOnScroll";
import { X, Sparkles, Maximize2 } from "lucide-react";

function CreativeArtworkThumbnail({ item }: { item: CreativeWorkItem }) {
  const [bg, accent, fg] = item.palette;

  return (
    <div
      className="relative h-44 w-full overflow-hidden border-b border-white/[0.08] p-5 flex flex-col justify-between select-none"
      style={{ backgroundColor: bg }}
    >
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span
          className="rounded-md px-2 py-0.5 font-medium"
          style={{ backgroundColor: `${accent}18`, color: accent }}
        >
          {item.category}
        </span>
        <span style={{ color: fg }} className="opacity-60">
          {item.year}
        </span>
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center my-2">
        {item.motif === "recruitment" && (
          <div
            className="w-full max-w-[210px] rounded-xl border p-3.5 space-y-2"
            style={{ borderColor: `${accent}55`, backgroundColor: "#14161D" }}
          >
            <div className="text-xs font-semibold" style={{ color: accent }}>
              WE ARE HIRING
            </div>
            <div className="h-1.5 w-3/4 rounded bg-white/25" />
            <div className="h-1.5 w-1/2 rounded bg-white/15" />
          </div>
        )}

        {item.motif === "safety" && (
          <div className="flex items-center gap-3">
            <div
              className="h-12 w-12 rounded-xl border flex items-center justify-center text-lg font-bold"
              style={{
                borderColor: `${accent}66`,
                color: accent,
                backgroundColor: "#0B0C10",
              }}
            >
              !
            </div>
            <div className="space-y-1.5 font-mono">
              <div className="text-xs font-semibold" style={{ color: accent }}>
                SAFETY FIRST
              </div>
              <div className="h-1.5 w-24 rounded bg-white/25" />
              <div className="h-1.5 w-16 rounded bg-white/15" />
            </div>
          </div>
        )}

        {item.motif === "branding" && (
          <div className="flex items-center gap-3">
            <div className="grid grid-cols-2 gap-1">
              <div className="h-5 w-5 rounded" style={{ backgroundColor: accent }} />
              <div className="h-5 w-5 rounded border border-white/25" />
              <div className="h-5 w-5 rounded bg-white/15" />
              <div className="h-5 w-5 rounded" style={{ backgroundColor: fg }} />
            </div>
            <div>
              <div className="text-sm font-semibold" style={{ color: fg }}>
                Brand System
              </div>
              <div className="text-[11px] font-mono" style={{ color: accent }}>
                Guidelines
              </div>
            </div>
          </div>
        )}

        {item.motif === "poster" && (
          <div
            className="w-28 h-24 rounded-xl border p-3 flex flex-col justify-between"
            style={{ borderColor: "rgba(255,255,255,0.2)", backgroundColor: "#14161D" }}
          >
            <div className="text-base font-bold leading-none" style={{ color: accent }}>
              01
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded" style={{ backgroundColor: fg }} />
              <div
                className="h-1 w-2/3 rounded opacity-45"
                style={{ backgroundColor: fg }}
              />
            </div>
          </div>
        )}

        {item.motif === "event" && (
          <div
            className="w-full max-w-[200px] rounded-xl border p-3.5 text-center space-y-1.5"
            style={{ borderColor: `${accent}55`, backgroundColor: "#14161D" }}
          >
            <Sparkles className="h-4 w-4 mx-auto" style={{ color: accent }} />
            <div className="text-xs font-semibold" style={{ color: fg }}>
              Event Visual Suite
            </div>
            <div className="text-[10px] font-mono opacity-80" style={{ color: accent }}>
              Digital &amp; Print Assets
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
        <div className="flex items-center gap-1.5">
          {item.palette.map((color) => (
            <span
              key={color}
              className="h-2.5 w-2.5 rounded-full border border-white/20"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-zinc-400 group-hover:text-[#D89A5B] transition-colors">
          <Maximize2 className="h-3 w-3" />
          Preview
        </span>
      </div>
    </div>
  );
}

export default function CreativeWorksSection() {
  const [activeCategory, setActiveCategory] = useState<CreativeCategory>("All");
  const [selectedWork, setSelectedWork] = useState<CreativeWorkItem | null>(null);

  const filteredWorks =
    activeCategory === "All"
      ? CREATIVE_WORKS
      : CREATIVE_WORKS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="creative-works"
      className="py-20 sm:py-24 bg-[#0B0C10] text-[#F4F4F5] border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <RevealOnScroll direction="up">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D89A5B]">
                05 · Creative Works
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Visual &amp; Brand Design
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Selected visual communication across recruitment campaigns,
                safety awareness posters, corporate branding, and event design.
              </p>
            </div>
          </RevealOnScroll>

          <div className="flex flex-wrap gap-2">
            {CREATIVE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === category
                    ? "bg-[#D89A5B] text-[#0B0C10] font-semibold"
                    : "border border-white/10 bg-[#121318] text-zinc-400 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedWork(item)}
                className="group surface-card text-left flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                <CreativeArtworkThumbnail item={item} />

                <div className="p-5 space-y-2.5">
                  <div>
                    <span className="font-mono text-[11px] text-[#D89A5B] block">
                      {item.context}
                    </span>
                    <h3 className="text-base font-semibold text-white group-hover:text-[#D89A5B] transition-colors mt-1">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedWork && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedWork(null)}
              className="fixed inset-0 bg-[#0B0C10]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-[#121318] overflow-hidden z-10 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0B0C10] text-zinc-300 hover:text-white cursor-pointer"
                aria-label="Close creative preview"
              >
                <X className="h-4 w-4" />
              </button>

              <CreativeArtworkThumbnail item={selectedWork} />

              <div className="p-6 space-y-4">
                <div>
                  <span className="rounded-full bg-[#D89A5B]/15 text-[#D89A5B] px-2.5 py-0.5 text-xs font-medium">
                    {selectedWork.category}
                  </span>
                  <h3 className="text-xl font-semibold text-white mt-2">
                    {selectedWork.title}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400 mt-0.5">
                    {selectedWork.context} · {selectedWork.year}
                  </p>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {selectedWork.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedWork.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-white/[0.08] bg-[#0B0C10] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
