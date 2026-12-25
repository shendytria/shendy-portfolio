"use client";

import { motion } from "framer-motion";
import {
  Code,
  Layers,
  Database,
  ShieldCheck,
  Palette,
  Users,
} from "lucide-react";
import { MARQUEE_TECH, SKILL_GROUPS } from "@/data/portfolio";

const ICONS = [Code, Layers, Database, ShieldCheck, Palette, Users];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-24 lg:py-28 bg-gradient-to-b from-[#FAF8FF] via-white to-[#FAF8FF] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-bold tracking-[0.16em] text-purple-600 uppercase mb-3">
            Technical Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Skills &amp; <span className="text-brand-gradient">Technologies</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            From Go backend services and relational databases to polished React/Next.js
            interfaces, mobile Flutter apps, and enterprise system documentation.
          </p>
        </motion.div>

        {/* Smooth Infinite Tech Marquee */}
        <div className="relative mb-14 py-3 overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#FAF8FF] to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#FAF8FF] to-transparent z-10" />

          <div className="animate-marquee flex gap-3">
            {[...MARQUEE_TECH, ...MARQUEE_TECH].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-purple-100 text-xs sm:text-sm font-semibold text-slate-700 shadow-2xs whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Categorized Skills Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={{ y: -5 }}
                className="group p-6 rounded-2xl bg-white border border-purple-100/90 shadow-[0_8px_30px_-12px_rgba(109,40,217,0.08)] hover:shadow-[0_18px_40px_-12px_rgba(109,40,217,0.16)] hover:border-purple-200 transition-all"
              >
                <div className="flex items-start gap-3.5 mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${group.accent} text-white flex items-center justify-center shrink-0 shadow-md shadow-purple-500/15 group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug">
                      {group.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-[#F8F5FF] text-slate-700 border border-purple-100/80 text-xs font-semibold group-hover:bg-purple-50 group-hover:text-purple-800 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
