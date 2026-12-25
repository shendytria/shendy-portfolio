"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      // If near the very bottom of the page, highlight Contact
      const reachedBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 60;
      if (reachedBottom) {
        setActiveSection("contact");
        return;
      }

      // Probe line positioned slightly below the fixed navbar
      const probeY = scrollY + 180;
      let current = "";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (probeY >= top) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/85 backdrop-blur-xl border-b border-purple-100/80 shadow-[0_8px_30px_rgb(109,40,217,0.06)]"
          : "py-5 bg-white/60 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Clean Brand Name */}
        <a
          href="#top"
          onClick={() => setActiveSection("")}
          className="group flex flex-col leading-none focus:outline-none z-10"
        >
          <span className="font-extrabold text-slate-900 text-sm sm:text-base lg:text-[17px] tracking-tight group-hover:text-purple-700 transition-colors whitespace-nowrap">
            Shendy Tria Amelyana
          </span>
          <span className="text-[11px] font-medium text-slate-500 mt-0.5 hidden sm:block">
            Software Engineer
          </span>
        </a>

        {/* Desktop Navigation — Centered */}
        <nav className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 isolate items-center gap-1 bg-white/75 border border-purple-100/80 rounded-full px-1.5 py-1 shadow-xs">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "text-purple-700"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-purple-100/85 z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden w-10 h-10 rounded-xl bg-white border border-purple-100 flex items-center justify-center text-slate-700 hover:text-purple-700 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-purple-100"
          >
            <div className="px-5 py-4 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileOpen(false);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "bg-purple-50 text-purple-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
