"use client";

import React, { useState } from "react";
import {
  SKILLS_HEADLINE,
  SKILLS_SUBTITLE,
  SKILL_CATEGORIES,
} from "@/data/skills";
import RevealOnScroll from "../animations/RevealOnScroll";
import { Cpu, Code2, Server, Database, Layout, Wrench } from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  "ui-ux": Layout,
  tools: Wrench,
};

export default function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-[#0B0C10] text-[#F4F4F5] border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <RevealOnScroll direction="up">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D89A5B]">
                02 · Keahlian &amp; Teknologi
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {SKILLS_HEADLINE}
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {SKILLS_SUBTITLE}
              </p>
            </div>
          </RevealOnScroll>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#D89A5B] text-[#0B0C10] font-semibold"
                  : "border border-white/10 bg-[#121318] text-zinc-400 hover:text-white"
              }`}
            >
              Semua ({SKILL_CATEGORIES.length})
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#D89A5B] text-[#0B0C10] font-semibold"
                    : "border border-white/10 bg-[#121318] text-zinc-400 hover:text-white"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Kategori Keahlian */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Cpu;
            return (
              <div
                key={category.id}
                className="surface-card p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D89A5B]/10 text-[#D89A5B]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-zinc-400">{category.summary}</p>
                    </div>
                  </div>

                  {/* Daftar Keahlian */}
                  <ul className="divide-y divide-white/[0.06] pt-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="py-2.5 first:pt-1 last:pb-0 flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="text-sm font-medium text-zinc-200">
                            {skill.name}
                          </div>
                          <div className="text-xs text-zinc-500">
                            {skill.detail}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-[#7CE0D3] bg-[#7CE0D3]/10 px-2 py-0.5 rounded-md">
                          {skill.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
