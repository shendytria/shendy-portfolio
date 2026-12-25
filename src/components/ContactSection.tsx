"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const TOPICS = [
  "Full-Time / Internship Role",
  "Web / API Project",
  "Collaboration",
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${topic}] Hello Shendy${senderName ? ` — from ${senderName}` : ""}`
    );
    const body = encodeURIComponent(
      message ||
        `Hi Shendy,\n\nI came across your portfolio and would love to connect regarding ${topic.toLowerCase()}.\n\nBest regards,\n${senderName || ""}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-24 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Luminous Signature Card inspired directly by Page 14 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[32px] bg-white border border-purple-100 shadow-[0_24px_80px_-20px_rgba(109,40,217,0.16)] overflow-hidden p-7 sm:p-12 lg:p-14"
        >
          {/* Ambient radial violet glow (matching Page 14 top-right aura) */}
          <div
            aria-hidden
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-300/25 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-fuchsia-200/25 blur-3xl pointer-events-none"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Side: Headline & Direct Channels */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.1] text-slate-900">
                  Let&apos;s create something{" "}
                  <span className="text-brand-gradient">exceptional</span>
                  <span className="text-slate-900">.</span>
                </h2>
                <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
                  Whether you&apos;re looking for a software engineer for your next
                  product, an enterprise web developer, or just want to connect
                  about tech — my inbox is always open.
                </p>
              </div>

              {/* Direct Contact Rows */}
              <div className="space-y-3 pt-1">
                {/* Email with 1-click Copy */}
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF8FF] border border-purple-100/90 hover:border-purple-300 transition-colors">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3.5 min-w-0 group"
                  >
                    <span className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <Mail className="w-4.5 h-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Email
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-slate-800 underline decoration-purple-300 underline-offset-4 truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-purple-100 text-xs font-semibold text-purple-700 hover:bg-purple-50 transition-colors shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF8FF] border border-purple-100/90 hover:border-purple-300 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <Linkedin className="w-4.5 h-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        LinkedIn
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-slate-800 underline decoration-purple-300 underline-offset-4 truncate">
                        {PROFILE.linkedinDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 shrink-0" />
                </a>

                {/* GitHub & Phone compact pair */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAF8FF] border border-purple-100/90 hover:border-purple-300 transition-colors group"
                  >
                    <span className="w-9 h-9 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                      <Github className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                        GitHub
                      </p>
                      <p className="text-xs font-bold text-slate-800 truncate">
                        @shendytria
                      </p>
                    </div>
                  </a>

                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAF8FF] border border-purple-100/90 hover:border-purple-300 transition-colors group"
                  >
                    <span className="w-9 h-9 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                        Phone / WhatsApp
                      </p>
                      <p className="text-xs font-bold text-slate-800 truncate">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side: Interactive Quick Message Card */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSendMail}
                className="p-6 sm:p-7 rounded-3xl bg-[#FAF8FF]/90 border border-purple-100 space-y-4"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Send a Quick Message
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pick a topic and compose a direct email in seconds.
                  </p>
                </div>

                {/* Topic Selector */}
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        topic === t
                          ? "bg-brand-gradient text-white shadow-sm"
                          : "bg-white text-slate-600 border border-purple-100 hover:border-purple-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="senderName"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex from Engineering Team"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-purple-100 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200/60 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project scope, or idea..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-purple-100 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200/60 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-brand-gradient shadow-lg shadow-purple-600/25 hover:shadow-xl hover:shadow-purple-600/35 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Open Email with Message
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
