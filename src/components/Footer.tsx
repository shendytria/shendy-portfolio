"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-purple-100/80 bg-[#FAF8FF] py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-slate-900">{PROFILE.name}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            Software Engineer • Surabaya, Indonesia
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full bg-white border border-purple-100 text-slate-600 hover:text-purple-700 hover:border-purple-300 flex items-center justify-center transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full bg-white border border-purple-100 text-slate-600 hover:text-purple-700 hover:border-purple-300 flex items-center justify-center transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-full bg-white border border-purple-100 text-slate-600 hover:text-purple-700 hover:border-purple-300 flex items-center justify-center transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white border border-purple-100 text-xs font-semibold text-slate-700 hover:text-purple-700 hover:border-purple-300 transition-colors"
          >
            Top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-6 pt-6 border-t border-purple-100/60 text-center sm:text-left text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Shendy Tria Amelyana. All rights reserved.</p>
      </div>
    </footer>
  );
}
