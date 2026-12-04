"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  CheckCircle2,
  Layers,
  Database,
  Code2,
  Server,
  Wrench,
  ExternalLink,
} from "lucide-react";
import { Project } from "@/data/projects";
import { GithubIcon } from "./BrandIcons";
import ProjectThumbnail from "./ProjectThumbnail";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B0C10]/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#121318] p-6 sm:p-8 text-[#F4F4F5] shadow-2xl"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0B0C10] text-zinc-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Header */}
          <div className="space-y-2.5 pr-12">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[#D89A5B]/15 text-[#D89A5B] px-2.5 py-0.5 font-medium">
                {project.category}
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 font-mono text-[11px]"
                style={{
                  color: project.accentColor,
                  backgroundColor: `${project.accentColor}15`,
                }}
              >
                {project.status}
              </span>
              <span className="font-mono text-zinc-400">
                {project.period} · {project.companyOrContext}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#D89A5B]">{project.subtitle}</p>
          </div>

          {/* Preview Screenshot / Architecture Visual */}
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
            <ProjectThumbnail
              theme={project.thumbnailTheme}
              title={project.title}
              accentColor={project.accentColor}
              previewImage={project.previewImage}
              liveUrl={project.liveDemoUrl}
            />
          </div>

          {/* Description */}
          <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
            {project.fullDescription}
          </p>

          {/* Problem & Solution */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/[0.08] bg-[#0B0C10] p-4 space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#D89A5B] font-semibold">
                Problem Statement
              </span>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#0B0C10] p-4 space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#7CE0D3] font-semibold">
                Solution Overview
              </span>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {project.solutionOverview}
              </p>
            </div>
          </div>

          {/* Key Features */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#D89A5B]" /> Key Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-[#0B0C10] p-3 text-xs sm:text-sm text-zinc-300"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D89A5B] shrink-0" />
                  <span className="leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0B0C10] p-5">
            <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-[#D89A5B]">
              <Layers className="h-4 w-4" />
              <span>Technology Stack</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-lg bg-[#121318] p-3 border border-white/[0.06]">
                <div className="flex items-center gap-1.5 text-white mb-2 font-medium">
                  <Code2 className="h-3.5 w-3.5 text-[#D89A5B]" /> Frontend
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.frontend.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-[#0B0C10] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-[#121318] p-3 border border-white/[0.06]">
                <div className="flex items-center gap-1.5 text-white mb-2 font-medium">
                  <Server className="h-3.5 w-3.5 text-[#D89A5B]" /> Backend
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.backend.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-[#0B0C10] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-[#121318] p-3 border border-white/[0.06]">
                <div className="flex items-center gap-1.5 text-white mb-2 font-medium">
                  <Database className="h-3.5 w-3.5 text-[#7CE0D3]" /> Database
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.database.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-[#0B0C10] px-2 py-0.5 font-mono text-[11px] text-[#7CE0D3]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-[#121318] p-3 border border-white/[0.06]">
                <div className="flex items-center gap-1.5 text-white mb-2 font-medium">
                  <Wrench className="h-3.5 w-3.5 text-zinc-400" /> Tooling
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.tooling.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-[#0B0C10] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D89A5B] px-4 py-2 text-xs font-semibold text-[#0B0C10] hover:bg-[#E5AA6D] transition-colors"
                >
                  <span>
                    {project.liveDemoUrl.includes("kawanapex.site")
                      ? "Visit kawanapex.site"
                      : "Open Live Website"}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white hover:border-[#D89A5B]/60 transition-colors"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {!project.liveDemoUrl && !project.githubUrl && (
                <span className="font-mono text-xs text-zinc-500">
                  Private internal repository (walkthrough available during interview)
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
