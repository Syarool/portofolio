"use client";

import React from "react";
import {
  EXPERIENCE_HEADLINE,
  EXPERIENCE_SUBTITLE,
  EXPERIENCES,
} from "@/data/experience";
import RevealOnScroll from "../animations/RevealOnScroll";
import { Building2, Calendar, MapPin } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-[#0B0C10] text-[#F4F4F5] border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <RevealOnScroll direction="up">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D89A5B]">
              03 · Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {EXPERIENCE_HEADLINE}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {EXPERIENCE_SUBTITLE}
            </p>
          </div>
        </RevealOnScroll>

        {/* Clean Resume-Style Experience List */}
        <div className="mt-10 space-y-6">
          {EXPERIENCES.map((exp) => (
            <RevealOnScroll key={exp.id} direction="up">
              <div className="surface-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                {/* Left Metadata */}
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D89A5B]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{exp.year}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-zinc-300">
                    <Building2 className="h-4 w-4 text-zinc-400 shrink-0" />
                    <span>{exp.company}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {exp.program && (
                      <span className="rounded-md bg-[#7CE0D3]/10 border border-[#7CE0D3]/25 px-2.5 py-0.5 font-mono text-[11px] text-[#7CE0D3]">
                        Program: {exp.program}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Right Contributions & Skills */}
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {exp.summary}
                  </p>

                  <ul className="space-y-2 text-sm text-zinc-400">
                    {exp.keyContributions.map((contrib, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D89A5B] shrink-0" />
                        <span className="leading-relaxed">{contrib}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
