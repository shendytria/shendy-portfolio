"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  ExternalLink,
  Github,
  CheckCircle2,
  FileText,
  Layers,
  ChevronLeft,
  ChevronRight,
  UserCheck,
} from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
}

export default function ProjectModal({
  project,
  onClose,
  onSelectProject,
  allProjects,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        const idx = allProjects.findIndex((p) => p.id === project.id);
        const next = allProjects[(idx + 1) % allProjects.length];
        if (next) onSelectProject(next);
      }
      if (e.key === "ArrowLeft") {
        const idx = allProjects.findIndex((p) => p.id === project.id);
        const prev =
          allProjects[(idx - 1 + allProjects.length) % allProjects.length];
        if (prev) onSelectProject(prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, onSelectProject, allProjects]);

  const currentIdx = project
    ? allProjects.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIdx >= 0
      ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIdx >= 0
      ? allProjects[(currentIdx + 1) % allProjects.length]
      : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/55 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[28px] bg-white border border-purple-100 shadow-[0_32px_90px_-20px_rgba(30,27,75,0.45)] overflow-hidden"
          >
            {/* Top Sticky Modal Header */}
            <div className="px-6 py-4 border-b border-purple-100/80 bg-white/95 backdrop-blur-md flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-bold tracking-[0.16em] text-purple-600 uppercase truncate">
                  {project.eyebrow}
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 truncate">
                  {project.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white bg-brand-gradient shadow-sm hover:opacity-95 transition-opacity"
                  >
                    Live Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
              {/* Showcase Screenshot */}
              <div
                className={`rounded-2xl overflow-hidden border border-purple-100 shadow-inner ${
                  project.imageBg || "bg-slate-50"
                }`}
              >
                <div className="px-4 py-2.5 bg-white/80 border-b border-slate-100 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
                  <span className="ml-2 text-[11px] font-mono text-slate-400 truncate">
                    {project.liveUrl || project.repoUrl || `${project.id}.app`}
                  </span>
                </div>
                <div className="relative flex items-center justify-center p-2 sm:p-4">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className={`w-full rounded-xl shadow-md ${
                      project.isMobileMockup
                        ? "max-h-[420px] object-contain"
                        : "max-h-[440px] object-contain bg-white"
                    }`}
                  />
                </div>
              </div>

              {/* Meta Row: Period & Role */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-2xl bg-[#F8F5FF] border border-purple-100 flex items-start gap-3">
                  <Calendar className="w-4.5 h-4.5 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-purple-600">
                      Project Period
                    </p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {project.period}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8F5FF] border border-purple-100 flex items-start gap-3">
                  <UserCheck className="w-4.5 h-4.5 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-purple-600">
                      My Role
                    </p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {project.roles.join(" • ")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Overview & Development */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-purple-600" />
                    Overview
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.overview}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600" />
                    Engineering &amp; Solution
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.development}
                  </p>
                </div>
              </div>

              {/* Contributions List */}
              <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-100 space-y-3">
                <h4 className="text-sm font-bold text-slate-900">
                  Key Contributions
                </h4>
                <ul className="space-y-2.5">
                  {project.contributions.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Documentation Block (when present) */}
              {project.documentation && (
                <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-start gap-3">
                  <FileText className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-purple-900 mb-1">
                      Documentation &amp; Architecture
                    </h4>
                    <p className="text-sm text-purple-900/80 leading-relaxed">
                      {project.documentation}
                    </p>
                  </div>
                </div>
              )}

              {/* Tech Stack + Mobile External Links */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 border border-purple-100 text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex sm:hidden items-center gap-2 w-full pt-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-gradient"
                    >
                      Live Demo
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub Repo
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Project Switcher Footer */}
            <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-4 shrink-0">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-purple-700 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="truncate max-w-[140px] sm:max-w-[220px]">
                    {prevProject.title}
                  </span>
                </button>
              ) : (
                <span />
              )}

              <span className="text-[11px] font-mono text-slate-400">
                {currentIdx + 1} / {allProjects.length}
              </span>

              {nextProject ? (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-purple-700 transition-colors cursor-pointer"
                >
                  <span className="truncate max-w-[140px] sm:max-w-[220px]">
                    {nextProject.title}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <span />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
