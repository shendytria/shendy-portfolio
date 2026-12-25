"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Sparkles,
  CheckCircle2,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import HeroCartoonCompanion from "./HeroCartoonCompanion";

const CODE_TABS = [
  {
    id: "go",
    filename: "report.go",
    lang: "Go",
    lines: [
      {
        tokens: [
          { text: "func ", cls: "text-purple-600 font-semibold" },
          { text: "GetReport", cls: "text-fuchsia-700 font-semibold" },
          { text: "(c ", cls: "text-slate-700" },
          { text: "*fiber.Ctx", cls: "text-indigo-600" },
          { text: ") ", cls: "text-slate-700" },
          { text: "error ", cls: "text-purple-600" },
          { text: "{", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "  data := ", cls: "text-slate-700" },
          { text: "db.Find", cls: "text-indigo-600 font-medium" },
          { text: "(c.Params(", cls: "text-slate-700" },
          { text: '"id"', cls: "text-emerald-600" },
          { text: "))", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "  if err := ", cls: "text-purple-600" },
          { text: "validate", cls: "text-fuchsia-700 font-medium" },
          { text: "(data); err != nil {", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "    return ", cls: "text-purple-600" },
          { text: "c.Status(422).JSON(err)", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [{ text: "  }", cls: "text-slate-700" }],
      },
      {
        tokens: [
          { text: "  return ", cls: "text-purple-600 font-medium" },
          { text: "c.Status(", cls: "text-slate-700" },
          { text: "200", cls: "text-amber-600 font-medium" },
          { text: ").JSON(data)", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [{ text: "}", cls: "text-slate-700" }],
      },
    ],
  },
  {
    id: "ts",
    filename: "engineer.ts",
    lang: "TypeScript",
    lines: [
      {
        tokens: [
          { text: "export const ", cls: "text-purple-600 font-semibold" },
          { text: "shendy", cls: "text-fuchsia-700 font-semibold" },
          { text: " = {", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "  role: ", cls: "text-slate-600" },
          { text: '"Software Engineer"', cls: "text-emerald-600" },
          { text: ",", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "  stack: ", cls: "text-slate-600" },
          { text: '["Go", "Next.js", "Laravel", "SQL"]', cls: "text-indigo-600" },
          { text: ",", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "  focus: ", cls: "text-slate-600" },
          { text: '"Full-Stack Web & Secure APIs"', cls: "text-emerald-600" },
          { text: ",", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "  campus: ", cls: "text-slate-600" },
          { text: '"Universitas Airlangga"', cls: "text-emerald-600" },
          { text: ",", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "  gpa: ", cls: "text-slate-600" },
          { text: "3.62", cls: "text-amber-600 font-semibold" },
          { text: ",", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [{ text: "} as const;", cls: "text-slate-700" }],
      },
    ],
  },
  {
    id: "sql",
    filename: "query.sql",
    lang: "PostgreSQL",
    lines: [
      {
        tokens: [
          { text: "SELECT ", cls: "text-purple-600 font-semibold" },
          { text: "site, COUNT(*) AS clauses", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "FROM ", cls: "text-purple-600 font-semibold" },
          { text: "public.gap_assessments", cls: "text-indigo-600 font-medium" },
        ],
      },
      {
        tokens: [
          { text: "WHERE ", cls: "text-purple-600 font-semibold" },
          { text: "status = ", cls: "text-slate-700" },
          { text: "'COMPLY_100'", cls: "text-emerald-600" },
        ],
      },
      {
        tokens: [
          { text: "GROUP BY ", cls: "text-purple-600 font-semibold" },
          { text: "site", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "ORDER BY ", cls: "text-purple-600 font-semibold" },
          { text: "clauses ", cls: "text-slate-700" },
          { text: "DESC", cls: "text-fuchsia-700 font-semibold" },
          { text: ";", cls: "text-slate-700" },
        ],
      },
      {
        tokens: [
          { text: "-- ✓ Real-time compliance synced", cls: "text-slate-400 italic" },
        ],
      },
    ],
  },
];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState("go");
  const cardRef = useRef<HTMLDivElement>(null);

  // Subtle interactive 3D tilt on the signature code card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentTab = CODE_TABS.find((t) => t.id === activeTab) ?? CODE_TABS[0];

  return (
    <section
      id="top"
      className="relative min-h-[90vh] pt-28 pb-20 lg:pt-36 lg:pb-24 bg-hero-mesh overflow-hidden flex items-center"
    >
      {/* Subtle architectural dot pattern */}
      <div className="absolute inset-0 bg-dot-grid opacity-40 pointer-events-none" />

      {/* Drifting soft ambient light blobs */}
      <motion.div
        aria-hidden
        animate={{ x: [0, 26, -12, 0], y: [0, -18, 14, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-purple-300/25 blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, -24, 18, 0], y: [0, 22, -12, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-24 w-[460px] h-[460px] rounded-full bg-fuchsia-300/20 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typography & CTA */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-purple-200/80 shadow-xs"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-purple-700 uppercase">
                {PROFILE.badge}
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-[64px] font-extrabold tracking-[-0.03em] leading-[1.14]">
                <span className="text-brand-gradient block pb-1">Shendy Tria</span>
                <span className="text-brand-gradient block -mt-1 pb-2">Amelyana</span>
              </h1>
            </motion.div>

            {/* Evergreen Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              Software Engineer specializing in full-stack web applications,
              scalable RESTful APIs, and reliable enterprise systems — turning
              complex business workflows into clean, maintainable digital
              products.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-brand-gradient shadow-lg shadow-purple-600/25 hover:shadow-xl hover:shadow-purple-600/35 hover:-translate-y-0.5 transition-all"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={PROFILE.cvUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-slate-800 bg-white border border-purple-200/90 hover:border-purple-400 hover:text-purple-700 hover:-translate-y-0.5 transition-all shadow-xs"
              >
                <Download className="w-4 h-4 text-purple-600" />
                Download CV
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-purple-700 hover:border-purple-300 hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <Github className="w-4.5 h-4.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-purple-700 hover:border-purple-300 hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <Linkedin className="w-4.5 h-4.5" />
                </a>
              </div>
            </motion.div>

            {/* Cute Interactive Cartoon Mini-Game Companion */}
            <HeroCartoonCompanion />
          </div>

          {/* Right Column: Interactive Signature Code Card + Floating Formal Avatar + Purple Stat Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative pt-6 pb-10 sm:px-4"
            style={{ perspective: 1100 }}
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative max-w-[500px] mx-auto"
            >
              {/* Soft glow behind card */}
              <div
                aria-hidden
                className="absolute -inset-4 bg-gradient-to-tr from-purple-400/25 via-fuchsia-300/20 to-indigo-300/25 rounded-[34px] blur-2xl -z-10"
              />

              {/* Main Interactive Code Window */}
              <div className="rounded-[26px] bg-white/95 backdrop-blur-xl border border-purple-100 shadow-[0_24px_64px_-16px_rgba(109,40,217,0.18)] overflow-hidden">
                {/* Window Chrome + Interactive File Tabs (padded right so avatar never overlaps tabs) */}
                <div className="px-4 sm:px-5 pr-20 sm:pr-24 py-3.5 bg-gradient-to-r from-purple-50/90 via-white to-fuchsia-50/60 border-b border-purple-100/80 flex items-center gap-3">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-300" />
                  </div>

                  <div className="flex isolate items-center gap-1 bg-white/90 border border-purple-100 rounded-full p-0.5">
                    {CODE_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative px-2.5 py-1 rounded-full text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                          activeTab === tab.id
                            ? "text-purple-700"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        {activeTab === tab.id && (
                          <motion.span
                            layoutId="hero-code-tab"
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-purple-100/90 z-0"
                          />
                        )}
                        <span className="relative z-10">{tab.filename}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Code Body */}
                <div className="p-5 sm:p-7 font-mono text-[13px] sm:text-sm leading-7 min-h-[248px] bg-white relative">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-0.5"
                  >
                    {currentTab.lines.map((line, lineIdx) => (
                      <div key={lineIdx} className="flex items-start gap-4">
                        <span className="w-5 text-right select-none text-slate-300 text-xs pt-0.5">
                          {lineIdx + 1}
                        </span>
                        <div className="whitespace-pre-wrap break-words">
                          {line.tokens.map((tok, tokIdx) => (
                            <span key={tokIdx} className={tok.cls}>
                              {tok.text}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>

                  {/* Decorative progress lines */}
                  <div className="mt-6 pt-4 border-t border-slate-100 space-y-2.5">
                    <div className="flex items-center gap-3 text-[11px] font-sans text-slate-500">
                      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        API &amp; Security Validated
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="inline-flex items-center gap-1 font-mono text-purple-600">
                        <Terminal className="w-3 h-3" />
                        {currentTab.lang}
                      </span>
                    </div>
                    <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-indigo-100 via-purple-100 to-transparent" />
                    <div className="h-2 w-3/5 rounded-full bg-gradient-to-r from-pink-100 via-fuchsia-100 to-transparent" />
                  </div>
                </div>
              </div>

              {/* Floating Formal Portrait Avatar (Top-Right) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-7 -right-3 sm:-right-5 w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-white shadow-[0_14px_34px_rgba(109,40,217,0.22)] ring-2 ring-purple-200/80 z-20"
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-purple-100 via-fuchsia-50 to-purple-200/80">
                  <img
                    src={PROFILE.avatarImage}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </motion.div>

              {/* Floating Signature Purple Featured Card (Bottom-Right) */}
              <motion.a
                href="#projects"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                whileHover={{ scale: 1.04 }}
                className="absolute -bottom-8 -right-2 sm:-right-6 w-48 sm:w-52 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#9333EA] text-white shadow-[0_20px_42px_-8px_rgba(109,40,217,0.52)] border border-white/20 z-20 cursor-pointer"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-purple-100 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-fuchsia-200" />
                  Featured Portfolio
                </div>
                <p className="text-lg sm:text-xl font-extrabold leading-tight tracking-tight">
                  8+ web, API &amp; mobile projects
                </p>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
