"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Github,
  Eye,
  Sparkles,
} from "lucide-react";
import {
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import ProjectModal from "./ProjectModal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Enterprise",
  "Full-Stack",
  "Backend",
  "Mobile",
  "AI & Cloud",
];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const countFor = (cat: ProjectCategory) =>
    cat === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(cat)).length;

  return (
    <section
      id="projects"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-purple-600 uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Selected Works
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-tight">
              Featured <span className="text-brand-gradient">Projects</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Real-world applications spanning enterprise internal platforms, Go
              RESTful APIs, e-commerce, cloud GPS telemetry, and Flutter mobile
              apps. Click any project for full case study details.
            </p>
          </div>

          <div className="text-xs font-medium text-slate-500 bg-purple-50/80 border border-purple-100 rounded-full px-4 py-2 self-start md:self-auto">
            Showing{" "}
            <span className="font-bold text-purple-700">
              {filteredProjects.length}
            </span>{" "}
            of {PROJECTS.length} projects
          </div>
        </motion.div>

        {/* Animated Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative isolate px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-slate-600 bg-[#F8F5FF] border border-purple-100/80 hover:border-purple-300 hover:text-purple-700"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-brand-gradient shadow-md shadow-purple-600/25 z-0"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {category}
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-white text-slate-500"
                    }`}
                  >
                    {countFor(category)}
                  </span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Responsive Project Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={`${activeCategory}-${project.id}`}
                initial={{ opacity: 0, y: 36, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.16 } }}
                whileHover={{ y: -6 }}
                transition={{
                  layout: { type: "spring", stiffness: 280, damping: 20 },
                  y: { type: "spring", stiffness: 280, damping: 17, mass: 0.85, delay: Math.min(index * 0.05, 0.22) },
                  scale: { type: "spring", stiffness: 280, damping: 17, mass: 0.85, delay: Math.min(index * 0.05, 0.22) },
                  opacity: { duration: 0.22, delay: Math.min(index * 0.04, 0.18) },
                }}
                onClick={() => setSelectedProject(project)}
                className="group relative flex flex-col rounded-[26px] bg-white border border-purple-100/90 shadow-[0_10px_35px_-14px_rgba(109,40,217,0.1)] hover:shadow-[0_24px_60px_-16px_rgba(109,40,217,0.2)] hover:border-purple-300/80 transition-[box-shadow,border-color] duration-300 overflow-hidden cursor-pointer"
              >
                {/* Screenshot Frame */}
                <div
                  className={`relative overflow-hidden border-b border-purple-100/70 ${
                    project.imageBg ||
                    "bg-gradient-to-br from-[#F7F3FF] via-slate-50 to-[#FFF5FA]"
                  }`}
                >
                  {/* Subtle Browser Top Chrome */}
                  <div className="px-4 py-2.5 flex items-center justify-between bg-white/80 backdrop-blur-sm border-b border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-purple-300/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-300/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-300/90" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <Calendar className="w-3 h-3 text-purple-500" />
                      {project.period}
                    </span>
                  </div>

                  {/* Image Area */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden p-3 sm:p-4 flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className={`w-full h-full rounded-xl shadow-sm transition-transform duration-500 group-hover:scale-[1.035] ${
                        project.isMobileMockup
                          ? "object-contain drop-shadow-lg"
                          : "object-cover object-top border border-slate-200/70"
                      }`}
                    />

                    {/* Hover "View Case Study" Glass Overlay */}
                    <div className="absolute inset-0 bg-purple-950/0 group-hover:bg-purple-950/15 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md text-xs font-bold text-purple-700 shadow-lg">
                        <Eye className="w-3.5 h-3.5" />
                        View Case Study
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold tracking-[0.14em] text-purple-600 uppercase">
                      {project.eyebrow}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[11px] font-semibold border border-purple-100">
                      {project.roles[0]}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-purple-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
                    {project.tagline}
                  </p>

                  {/* Tech Stack & Action Links */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="px-2 py-1 rounded-lg bg-purple-50 text-[11px] font-semibold text-purple-700">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>

                    <div
                      className="flex items-center gap-1.5 shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="w-8 h-8 rounded-full bg-purple-50 text-purple-700 hover:bg-purple-600 hover:text-white flex items-center justify-center transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-900 hover:text-white flex items-center justify-center transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect ${project.title}`}
                        className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 group-hover:bg-brand-gradient group-hover:text-white flex items-center justify-center transition-all cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        allProjects={PROJECTS}
      />
    </section>
  );
}
