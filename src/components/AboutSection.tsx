"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, GraduationCap, Code2, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

function AnimatedCounter({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    requestAnimationFrame(tick);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Portrait + Glass Card + Floating Pastel Skill Pills (Inspired by Page 2) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative max-w-[440px] mx-auto">
              {/* Soft background halo */}
              <div
                aria-hidden
                className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-purple-100/80 via-fuchsia-50/70 to-indigo-100/70 blur-xl -z-10"
              />

              {/* Portrait Container */}
              <div className="relative rounded-[28px] overflow-hidden shadow-[0_24px_60px_-15px_rgba(88,28,135,0.2)] border-4 border-white aspect-[4/4.4] bg-purple-50 group">
                <img
                  src={PROFILE.portraitImage}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover object-[50%_72%] group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/25 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Glassmorphic Overlay Card (Bottom-Right, matching Page 2) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
                whileHover={{ y: -4 }}
                className="relative sm:absolute sm:-bottom-8 sm:-right-6 mt-4 sm:mt-0 sm:w-64 p-5 rounded-2xl bg-white/92 backdrop-blur-xl border border-purple-100 shadow-[0_18px_40px_-10px_rgba(109,40,217,0.18)]"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                    <Code2 className="w-4 h-4" />
                  </span>
                  <p className="text-sm font-bold text-purple-700">
                    Software Engineering
                  </p>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  D4 Informatics Engineering student focused on scalable web
                  applications, RESTful APIs, and system reliability.
                </p>
              </motion.div>
            </div>

            {/* Pastel Floating Skill Pills Cluster (matching Page 2) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 sm:mt-14 flex flex-wrap gap-2 max-w-[340px] mx-auto lg:mx-0"
            >
              {PROFILE.floatingAboutSkills.map((pill) => (
                <motion.span
                  key={pill.name}
                  whileHover={{ y: -3, scale: 1.04 }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border shadow-2xs transition-colors cursor-default ${
                    pill.variant === "rose"
                      ? "bg-pink-50/90 border-pink-200/80 text-pink-600"
                      : "bg-purple-50/90 border-purple-200/80 text-purple-700"
                  }`}
                >
                  {pill.name}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Narrative + Location & Education Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-100 text-xs font-semibold text-purple-700">
              <Sparkles className="w-3.5 h-3.5" />
              About Me
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.18] text-slate-900">
                Hi, I&apos;m{" "}
                <span className="text-brand-gradient inline-block pb-1">
                  {PROFILE.name}
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              {PROFILE.summaryParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Location & Education Highlight Cards (Matching Page 2) */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <motion.div
                whileHover={{ y: -3 }}
                className="p-5 rounded-2xl bg-[#F4F1FF] border border-purple-100/90 transition-shadow hover:shadow-md hover:shadow-purple-500/5"
              >
                <div className="flex items-center gap-2 text-purple-700 font-semibold text-xs uppercase tracking-wider mb-1.5">
                  <MapPin className="w-4 h-4" />
                  Location
                </div>
                <p className="text-base font-bold text-slate-900">
                  Surabaya, Indonesia
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Open to WFO, Hybrid & Remote
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                className="p-5 rounded-2xl bg-[#F4F1FF] border border-purple-100/90 transition-shadow hover:shadow-md hover:shadow-purple-500/5"
              >
                <div className="flex items-center gap-2 text-purple-700 font-semibold text-xs uppercase tracking-wider mb-1.5">
                  <GraduationCap className="w-4 h-4" />
                  Education
                </div>
                <p className="text-base font-bold text-slate-900">
                  {PROFILE.university}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {PROFILE.degree} • GPA {PROFILE.gpa}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Animated Key Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#FAF7FF] to-white border border-purple-100/90 text-center hover:border-purple-300/80 hover:shadow-lg hover:shadow-purple-500/5 transition-all"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-brand-gradient tracking-tight">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1.5">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
