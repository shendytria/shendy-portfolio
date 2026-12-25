"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Award,
  Users,
  CheckCircle2,
  Calendar,
  Sparkles,
  Eye,
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  ORGANIZATIONS,
  type CertificationItem,
} from "@/data/portfolio";

export default function ExperienceSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
      if (e.key === "ArrowRight") {
        const idx = CERTIFICATIONS.findIndex((c) => c.id === selectedCert.id);
        setSelectedCert(CERTIFICATIONS[(idx + 1) % CERTIFICATIONS.length]);
      }
      if (e.key === "ArrowLeft") {
        const idx = CERTIFICATIONS.findIndex((c) => c.id === selectedCert.id);
        setSelectedCert(
          CERTIFICATIONS[
            (idx - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
          ]
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedCert]);

  const activeCertIdx = selectedCert
    ? CERTIFICATIONS.findIndex((c) => c.id === selectedCert.id)
    : -1;

  return (
    <section
      id="experience"
      className="relative py-24 lg:py-32 bg-hero-mesh overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
        {/* Work Experience Header & Cards */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-purple-600 uppercase mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              Career Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              My <span className="text-brand-gradient">Experience</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Hands-on software engineering in an enterprise pharmaceutical
              environment paired with remote editorial collaboration and campus
              leadership.
            </p>
          </motion.div>

          {/* Timeline Cards */}
          <div className="relative max-w-4xl mx-auto space-y-6">
            {/* Vertical subtle timeline connector (desktop) */}
            <div
              aria-hidden
              className="hidden md:block absolute left-8 top-10 bottom-10 w-[2px] bg-gradient-to-b from-purple-400 via-fuchsia-300 to-purple-100"
            />

            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="relative md:pl-20"
              >
                {/* Timeline Dot */}
                <div
                  aria-hidden
                  className="hidden md:flex absolute left-[22px] top-9 w-5 h-5 rounded-full bg-white border-4 border-purple-600 shadow-md shadow-purple-500/30 z-10"
                />

                <div className="p-6 sm:p-8 rounded-[26px] bg-white/95 backdrop-blur-md border border-purple-100/90 shadow-[0_14px_42px_-16px_rgba(109,40,217,0.14)] hover:shadow-[0_22px_54px_-16px_rgba(109,40,217,0.2)] transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-100">
                    <div className="space-y-2">
                      {exp.logo ? (
                        exp.logoSquare ? (
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl overflow-hidden border border-purple-100 shadow-xs shrink-0 bg-white">
                              <img
                                src={exp.logo}
                                alt={exp.company}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="text-base font-extrabold text-slate-800">
                              {exp.company}
                            </span>
                          </div>
                        ) : (
                          <div className="h-9 flex items-center">
                            <img
                              src={exp.logo}
                              alt={exp.company}
                              className="h-8 w-auto object-contain"
                            />
                          </div>
                        )
                      ) : (
                        <span className="inline-flex items-center gap-2 text-sm font-bold text-purple-700">
                          <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500" />
                          {exp.company}
                        </span>
                      )}
                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-slate-500">
                          {exp.company} • {exp.type}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-xs font-bold text-purple-700 self-start shrink-0">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-4">
                    {exp.summary}
                  </p>

                  <ul className="space-y-2.5">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.techStack && (
                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                      {exp.techStack.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-lg bg-[#F8F5FF] text-purple-700 border border-purple-100 text-xs font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Certifications Side-by-Side */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 p-6 sm:p-7 rounded-[26px] bg-white/95 border border-purple-100 shadow-sm space-y-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-gradient text-white flex items-center justify-center shadow-md shadow-purple-500/20">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Education
                </h3>
                <p className="text-xs text-slate-500">
                  Academic foundation &amp; achievements
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="p-4 rounded-2xl bg-[#FAF8FF] border border-purple-100/80 space-y-2"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">
                        {edu.institution}
                      </h4>
                      <p className="text-sm text-purple-700 font-semibold">
                        {edu.degree}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-purple-100 text-slate-600">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-700">{edu.gpa}</p>
                  {edu.achievements && (
                    <ul className="space-y-1.5 pt-1">
                      {edu.achievements.map((ach, i) => (
                        <li
                          key={i}
                          className="text-xs text-slate-600 leading-relaxed flex items-start gap-2"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-purple-500 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Column (Interactive with View Certificate Modal) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-6 p-6 sm:p-7 rounded-[26px] bg-white/95 border border-purple-100 shadow-sm space-y-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-600 to-purple-600 text-white flex items-center justify-center shadow-md shadow-fuchsia-500/20">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Certifications
                  </h3>
                  <p className="text-xs text-slate-500">
                    Click any certificate to preview credential
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3.5">
              {CERTIFICATIONS.map((cert) => (
                <motion.button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  whileHover={{ x: 4 }}
                  className="w-full text-left group p-4 rounded-2xl bg-[#FAF8FF] border border-purple-100/80 hover:border-purple-300 hover:bg-purple-50/50 transition-all flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-purple-100/80 text-purple-700 text-[10px] font-bold uppercase tracking-wider">
                        {cert.badge}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {cert.date}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 group-hover:text-purple-700 transition-colors text-sm leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-medium text-slate-500">
                      {cert.issuer}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-purple-200/80 text-[11px] font-semibold text-purple-700 group-hover:bg-brand-gradient group-hover:text-white group-hover:border-transparent transition-all shrink-0 self-center shadow-2xs">
                    <Eye className="w-3.5 h-3.5" />
                    View
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Organizational Leadership Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-8 rounded-[26px] bg-white/95 border border-purple-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Leadership &amp; Organizational Experience
              </h3>
              <p className="text-xs text-slate-500">
                BEM Universitas Airlangga &amp; D4 Informatics Engineering
                Association
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {ORGANIZATIONS.map((org) => (
              <div
                key={`${org.role}-${org.organization}`}
                className="p-4 rounded-2xl bg-[#FAF8FF] border border-purple-100/80 hover:border-purple-200 transition-colors"
              >
                <p className="text-[11px] font-semibold text-purple-600 mb-1">
                  {org.period}
                </p>
                <h4 className="font-bold text-slate-900 text-sm leading-snug">
                  {org.role}
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {org.organization}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              key={selectedCert.id}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[26px] bg-white border border-purple-100 shadow-[0_32px_90px_-20px_rgba(30,27,75,0.45)] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-purple-100/80 flex items-center justify-between gap-4 shrink-0">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600">
                    {selectedCert.badge} • {selectedCert.date}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 truncate">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-slate-500 truncate">
                    {selectedCert.issuer}
                    {selectedCert.credentialId
                      ? ` • ID: ${selectedCert.credentialId}`
                      : ""}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white bg-brand-gradient shadow-sm hover:opacity-95 transition-opacity"
                  >
                    Open Full PDF
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-700 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

              {/* Certificate Image Preview */}
              <div className="p-4 sm:p-6 bg-slate-50 overflow-y-auto flex flex-col items-center justify-center">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full max-h-[66vh] object-contain rounded-xl border border-slate-200/80 shadow-md bg-white"
                />
                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sm:hidden mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-brand-gradient"
                >
                  Open Full PDF
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Prev / Next Certificate Navigation */}
              <div className="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-between gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedCert(
                      CERTIFICATIONS[
                        (activeCertIdx - 1 + CERTIFICATIONS.length) %
                          CERTIFICATIONS.length
                      ]
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-purple-700 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>

                <span className="text-[11px] font-mono text-slate-400">
                  {activeCertIdx + 1} / {CERTIFICATIONS.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedCert(
                      CERTIFICATIONS[
                        (activeCertIdx + 1) % CERTIFICATIONS.length
                      ]
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-purple-700 transition-colors cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
