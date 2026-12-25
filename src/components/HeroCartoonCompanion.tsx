"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
}

const DODGE_QUIPS = [
  "Hehe, missed! ✨",
  "Too slow~ 🚀",
  "Catch me! 😆",
  "Zooming! ⚡",
  "Nice try! 💜",
  "Eits, gak kena! 😄",
];

const CAUGHT_QUIPS = [
  "You caught me! 🎉",
  "GG! +1 Star ⭐",
  "Boop! Let's collab 💜",
  "Fast reflexes! 🏆",
];

const SPARKLE_COLORS = ["#9333EA", "#EC4899", "#6366F1", "#F59E0B", "#38BDF8"];

const BG_STARS = [
  { top: "14%", left: "6%", size: 16, delay: 0, dur: 4.5, color: "#A855F7" },
  { top: "24%", right: "7%", size: 14, delay: 0.9, dur: 5.2, color: "#EC4899" },
  { bottom: "20%", left: "4%", size: 12, delay: 1.4, dur: 4.8, color: "#6366F1" },
  { bottom: "16%", right: "5%", size: 18, delay: 0.4, dur: 5.6, color: "#C026D3" },
  { top: "55%", left: "46%", size: 11, delay: 1.8, dur: 4.2, color: "#8B5CF6" },
  { top: "12%", left: "44%", size: 13, delay: 0.6, dur: 5.0, color: "#D946EF" },
];

export default function HeroCartoonCompanion() {
  const arenaRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLButtonElement>(null);

  const [mood, setMood] = useState<"idle" | "dodge" | "happy">("idle");
  const [speech, setSpeech] = useState("Hi! Catch me ✨");
  const [score, setScore] = useState(0);
  const [facingLeft, setFacingLeft] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  // Position relative to the playground strip below hero CTAs
  const posX = useMotionValue(0);
  const posY = useMotionValue(0);
  const smoothX = useSpring(posX, { stiffness: 220, damping: 16, mass: 0.7 });
  const smoothY = useSpring(posY, { stiffness: 220, damping: 16, mass: 0.7 });

  const lastDodgeAt = useRef(0);
  const quipIdx = useRef(0);
  const sparkleId = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Periodic cute cartoon blink
  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  const spawnSparkles = (originX: number, originY: number, count = 7) => {
    const batch: Sparkle[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 28 + Math.random() * 44;
      return {
        id: ++sparkleId.current,
        x: originX,
        y: originY,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 14,
        color:
          SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
        size: 8 + Math.random() * 7,
      };
    });
    setSparkles((prev) => [...prev.slice(-18), ...batch]);
    setTimeout(() => {
      setSparkles((prev) =>
        prev.filter((s) => !batch.some((b) => b.id === s.id))
      );
    }, 750);
  };

  // Track cursor for eye-following & playful dodge reaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const botEl = botRef.current;
      const arenaEl = arenaRef.current;
      if (!botEl || !arenaEl) return;

      const botRect = botEl.getBoundingClientRect();
      const botCx = botRect.left + botRect.width / 2;
      const botCy = botRect.top + botRect.height / 2;

      const dx = e.clientX - botCx;
      const dy = e.clientY - botCy;
      const dist = Math.hypot(dx, dy);

      // Smooth eye tracking toward pointer
      const maxEye = 3.6;
      const nx = dist > 1 ? (dx / dist) * Math.min(maxEye, dist / 24) : 0;
      const ny = dist > 1 ? (dy / dist) * Math.min(maxEye, dist / 24) : 0;
      setEyeOffset({ x: nx, y: ny });

      // Playful game-like dodge when cursor comes close!
      const now = Date.now();
      const DODGE_DISTANCE = 92;
      const COOLDOWN_MS = 380;

      if (dist < DODGE_DISTANCE && now - lastDodgeAt.current > COOLDOWN_MS) {
        lastDodgeAt.current = now;
        const arenaRect = arenaEl.getBoundingClientRect();
        const maxRangeX = Math.max(80, arenaRect.width - 120);
        const maxRangeY = 32;

        // Jump away from the cursor horizontally + tiny playful hop vertically
        const currentX = posX.get();
        const awayDir = dx > 0 ? -1 : 1;
        let nextX = currentX + awayDir * (105 + Math.random() * 85);

        // Bounce cleanly within arena bounds
        if (nextX < 0) nextX = Math.min(maxRangeX, 110 + Math.random() * (maxRangeX - 110));
        if (nextX > maxRangeX) nextX = Math.max(0, Math.random() * (maxRangeX - 110));

        const nextY = (Math.random() - 0.5) * maxRangeY;

        setFacingLeft(nextX < currentX);
        posX.set(nextX);
        posY.set(nextY);

        spawnSparkles(currentX + 38, posY.get() + 34, 6);

        quipIdx.current = (quipIdx.current + 1) % DODGE_QUIPS.length;
        setMood("dodge");
        setSpeech(DODGE_QUIPS[quipIdx.current]);

        if (resetTimer.current) clearTimeout(resetTimer.current);
        resetTimer.current = setTimeout(() => {
          setMood("idle");
        }, 700);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, [posX, posY]);

  const handleCatchClick = () => {
    const newScore = score + 1;
    setScore(newScore);
    setMood("happy");
    setSpeech(CAUGHT_QUIPS[newScore % CAUGHT_QUIPS.length]);
    spawnSparkles(posX.get() + 38, posY.get() + 30, 11);

    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      setMood("idle");
      setSpeech("Catch me again! ✨");
    }, 1500);
  };

  return (
    <>
      {/* Subtle twinkling pastel cartoon stars in Hero background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-[1]"
      >
        {BG_STARS.map((star, idx) => (
          <motion.svg
            key={idx}
            width={star.size}
            height={star.size}
            viewBox="0 0 24 24"
            fill={star.color}
            style={{
              position: "absolute",
              top: star.top,
              left: star.left,
              right: star.right,
              bottom: star.bottom,
            }}
            animate={{
              scale: [0.75, 1.15, 0.75],
              rotate: [0, 22, 0],
              opacity: [0.22, 0.52, 0.22],
            }}
            transition={{
              duration: star.dur,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
          </motion.svg>
        ))}
      </div>

      {/* Interactive Mini-Game Mascot Arena (Cleanly positioned under Hero Left Column) */}
      <div
        ref={arenaRef}
        className="relative mt-7 h-[108px] w-full max-w-[460px] select-none"
      >
        {/* Subtle ground path indicator */}
        <div className="absolute bottom-2 left-2 right-6 h-px bg-gradient-to-r from-purple-200/70 via-fuchsia-200/60 to-transparent pointer-events-none" />

        {/* Mini Score Pill (appears once user catches the character!) */}
        <AnimatePresence>
          {score > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute right-0 bottom-4 px-2.5 py-1 rounded-full bg-white/90 border border-purple-200 text-[11px] font-bold text-purple-700 shadow-xs"
            >
              ⭐ Caught: {score}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bursting Cartoon Sparkle Stars */}
        {sparkles.map((s) => (
          <motion.svg
            key={s.id}
            width={s.size}
            height={s.size}
            viewBox="0 0 24 24"
            fill={s.color}
            initial={{ x: s.x, y: s.y, scale: 0.4, opacity: 1, rotate: 0 }}
            animate={{
              x: s.x + s.dx,
              y: s.y + s.dy,
              scale: 1.15,
              opacity: 0,
              rotate: 120,
            }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute top-0 left-0 pointer-events-none z-20"
          >
            <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
          </motion.svg>
        ))}

        {/* Cute Dodging Cartoon Dev-Bot Companion ("Byte") */}
        <motion.button
          ref={botRef}
          type="button"
          onClick={handleCatchClick}
          aria-label="Playful cartoon mascot - click to catch"
          style={{ x: smoothX, y: smoothY }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-5 left-0 group focus:outline-none cursor-pointer z-10"
        >
          {/* Floating Cartoon Speech Bubble */}
          <motion.div
            key={speech}
            initial={{ opacity: 0, y: 6, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.22 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-white/95 border border-purple-200/90 text-[11px] font-bold text-purple-700 shadow-sm pointer-events-none"
          >
            {speech}
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-r border-b border-purple-200/90 rotate-45" />
          </motion.div>

          {/* Bouncy Idle / Dodge / Happy Body */}
          <motion.div
            animate={
              mood === "happy"
                ? { y: [0, -14, 0], rotate: [0, -12, 12, 0], scale: [1, 1.12, 1] }
                : mood === "dodge"
                  ? { y: [0, -10, 0], scaleX: [1, 1.12, 0.94, 1], scaleY: [1, 0.9, 1.08, 1] }
                  : { y: [0, -5, 0] }
            }
            transition={
              mood === "idle"
                ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.42, ease: "easeOut" }
            }
            className="relative"
          >
            {/* Custom Kawaii Cartoon Dev-Bot SVG */}
            <svg
              width="76"
              height="74"
              viewBox="0 0 88 86"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                transform: facingLeft ? "scaleX(-1)" : "scaleX(1)",
                transition: "transform 0.2s ease",
              }}
              className="drop-shadow-[0_10px_16px_rgba(124,58,237,0.22)]"
            >
              {/* Soft ground shadow */}
              <ellipse
                cx="44"
                cy="81"
                rx="22"
                ry="4"
                fill="rgba(124,58,237,0.16)"
              />

              {/* Cute Glowing Antenna */}
              <path
                d="M44 16V8"
                stroke="#8B5CF6"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="44" cy="6.5" r="4.5" fill="#D946EF" />
              <circle cx="42.5" cy="5.2" r="1.5" fill="#FFFFFF" />

              {/* Cute Cat-Ear Headphones */}
              <path
                d="M20 26L25 14L34 21Z"
                fill="#7C3AED"
                stroke="#6D28D9"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M68 26L63 14L54 21Z"
                fill="#7C3AED"
                stroke="#6D28D9"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M23 23L26 17.5L30.5 21Z"
                fill="#F0ABFC"
              />
              <path
                d="M65 23L62 17.5L57.5 21Z"
                fill="#F0ABFC"
              />

              {/* Left & Right Floating Chubby Hands */}
              <rect
                x="6"
                y="45"
                width="10"
                height="16"
                rx="5"
                fill="#EDE9FE"
                stroke="#8B5CF6"
                strokeWidth="2.4"
              />
              <rect
                x="72"
                y="45"
                width="10"
                height="16"
                rx="5"
                fill="#EDE9FE"
                stroke="#8B5CF6"
                strokeWidth="2.4"
              />

              {/* Marshmallow Rounded Robot Body/Head */}
              <rect
                x="16"
                y="18"
                width="56"
                height="48"
                rx="22"
                fill="url(#botBodyGrad)"
                stroke="#7C3AED"
                strokeWidth="2.6"
              />

              {/* Glossy Dark Indigo Visor Screen */}
              <rect
                x="23"
                y="26"
                width="42"
                height="28"
                rx="13"
                fill="#1E1B4B"
              />

              {/* Subtle Screen Reflection */}
              <path
                d="M29 30.5C33 28.5 39 28.5 43 29.5"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {/* Expressive Eyes (follow mouse / blink / happy squint!) */}
              <g
                transform={`translate(${facingLeft ? -eyeOffset.x : eyeOffset.x}, ${eyeOffset.y})`}
              >
                {mood === "happy" ? (
                  <>
                    <path
                      d="M31 40C32.5 36.5 36.5 36.5 38 40"
                      stroke="#38BDF8"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 40C51.5 36.5 55.5 36.5 57 40"
                      stroke="#38BDF8"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </>
                ) : isBlinking ? (
                  <>
                    <line
                      x1="31"
                      y1="39.5"
                      x2="38"
                      y2="39.5"
                      stroke="#67E8F9"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <line
                      x1="50"
                      y1="39.5"
                      x2="57"
                      y2="39.5"
                      stroke="#67E8F9"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </>
                ) : (
                  <>
                    {/* Left Eye */}
                    <circle cx="34.5" cy="39" r="4.6" fill="#67E8F9" />
                    <circle cx="33" cy="37.4" r="1.6" fill="#FFFFFF" />
                    {/* Right Eye */}
                    <circle cx="53.5" cy="39" r="4.6" fill="#67E8F9" />
                    <circle cx="52" cy="37.4" r="1.6" fill="#FFFFFF" />
                  </>
                )}
              </g>

              {/* Cute Rosy Cheeks */}
              <ellipse cx="28.5" cy="45.5" rx="3.2" ry="1.8" fill="#F472B6" opacity="0.8" />
              <ellipse cx="59.5" cy="45.5" rx="3.2" ry="1.8" fill="#F472B6" opacity="0.8" />

              {/* Cute Expressive Mouth */}
              {mood === "dodge" ? (
                <circle cx="44" cy="46.5" r="2.5" fill="#F0ABFC" />
              ) : (
                <path
                  d="M40.5 45.5C42 48 46 48 47.5 45.5"
                  stroke="#F0ABFC"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
              )}

              {/* Cute Tiny Feet */}
              <rect
                x="28"
                y="65"
                width="11"
                height="9"
                rx="4.5"
                fill="#7C3AED"
              />
              <rect
                x="49"
                y="65"
                width="11"
                height="9"
                rx="4.5"
                fill="#7C3AED"
              />

              {/* Belly Mini Heart / Badge */}
              <circle cx="44" cy="60.5" r="2.2" fill="#D946EF" />

              <defs>
                <linearGradient
                  id="botBodyGrad"
                  x1="16"
                  y1="18"
                  x2="72"
                  y2="66"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#F3E8FF" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </motion.button>
      </div>
    </>
  );
}
