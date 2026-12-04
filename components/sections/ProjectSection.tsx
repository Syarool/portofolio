"use client";

import React, { useState } from "react";
import { PROJECTS, Project } from "@/data/projects";
import RevealOnScroll from "../animations/RevealOnScroll";
import ProjectModal from "../ui/ProjectModal";
import ProjectThumbnail from "../ui/ProjectThumbnail";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import { GithubIcon } from "../ui/BrandIcons";

function ProjectCard({
  project,
  index,
  onInspect,
}: {
  project: Project;
  index: number;
  onInspect: (project: Project) => void;
}) {
  const allTech = [
    ...project.techStack.frontend,
    ...project.techStack.backend,
    ...project.techStack.database,
  ];

  return (
    <article className="group surface-card flex flex-col justify-between overflow-hidden">
      <div>
        {/* Real Landing Page Screenshot or Clean Architecture Preview */}
        <ProjectThumbnail
          theme={project.thumbnailTheme}
          title={project.title}
          accentColor={project.accentColor}
          previewImage={project.previewImage}
          liveUrl={project.liveDemoUrl}
          compact
        />

        {/* Card Body */}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono text-zinc-400">
              0{index + 1} · {project.category}
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
              style={{
                color: project.accentColor,
                backgroundColor: `${project.accentColor}15`,
              }}
            >
              {project.status}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-[#D89A5B] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
              {project.shortDescription}
            </p>
          </div>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {allTech.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
            {allTech.length > 5 && (
              <span className="px-2 py-1 font-mono text-[11px] text-zinc-500">
                +{allTech.length - 5}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 pb-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 hover:text-[#D89A5B] transition-colors cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5 text-[#D89A5B]" />
          <span>View Case Study</span>
        </button>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-[#D89A5B]/60 hover:text-white transition-colors"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D89A5B]/15 border border-[#D89A5B]/40 px-3 py-1.5 text-xs font-medium text-[#D89A5B] hover:bg-[#D89A5B] hover:text-[#0B0C10] transition-colors"
              aria-label={`Open live website for ${project.title}`}
            >
              <span>
                {project.liveDemoUrl.includes("kawanapex.site")
                  ? "kawanapex.site"
                  : project.liveDemoUrl.includes("undangan-sabian-aqiqah")
                  ? "Live Invitation"
                  : "Live Demo"}
              </span>
              {project.liveDemoUrl.includes("kawanapex.site") ||
              project.liveDemoUrl.includes("undangan-sabian-aqiqah") ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ExternalLink className="h-3 w-3" />
              )}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-[#0B0C10] text-[#F4F4F5] border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <RevealOnScroll direction="up">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D89A5B]">
                04 · Featured Projects
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Selected Work &amp; Business Systems
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Four featured projects spanning enterprise hiring (live at{" "}
                <a
                  href="https://kawanapex.site"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-200 underline decoration-[#D89A5B]/60 hover:text-[#D89A5B]"
                >
                  kawanapex.site
                </a>
                ), digital onboarding, CV filtering, and interactive web applications.
              </p>
            </div>
          </RevealOnScroll>
        </div>

        {/* Clean 2-Column Symmetrical Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
