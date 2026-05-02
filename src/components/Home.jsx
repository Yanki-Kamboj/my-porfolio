import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation, animate } from "framer-motion";
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from "react-icons/fa";
import profile from "../assets/pppp.jpg";

// ── Typewriter cycling roles ──────────────────────────────────────────────────
const ROLES = [
  "Frontend Developer",
  "UI/UX Enthusiast",
  "React Wizard",
  "Creative Coder",
  "Visual Architect",
];

// ── Social links ──────────────────────────────────────────────────────────────
const SOCIALS = [
  {
    Icon: FaLinkedin,
    color: "#0a66c2",
    href: "https://www.linkedin.com/in/manish-kamboj-97b319303/",
    label: "LinkedIn",
  },
  {
    Icon: FaGithub,
    color: "#e2e8f0",
    href: "https://github.com/Yanki-Kamboj",
    label: "GitHub",
  },
  {
    Icon: FaTwitter,
    color: "#1da1f2",
    href: "https://twitter.com/10Kamboj22253",
    label: "Twitter",
  },
  {
    Icon: FaInstagram,
    color: "#e1306c",
    href: "https://www.instagram.com/manishdhot_/",
    label: "Instagram",
  },
];

function useTypewriter(words, speed = 80, pause = 1400) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    }
    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

// ── Glitch letter component ───────────────────────────────────────────────────
function GlitchLetter({ char, index }) {
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const schedule = () => {
      const wait = 2000 + Math.random() * 6000 + index * 120;
      return setTimeout(() => {
        setGlitching(true);
        setTimeout(() => setGlitching(false), 160);
        schedule();
      }, wait);
    };
    const t = schedule();
    return () => clearTimeout(t);
  }, [index]);

  return (
    <motion.span
      className="relative inline-block"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.045, type: "spring", stiffness: 180 }}
      style={{ display: "inline-block" }}
    >
      <span
        className={`relative z-10 transition-all duration-75 ${glitching ? "text-cyan-400" : ""}`}
        style={
          glitching
            ? {
                textShadow: "2px 0 #ff00ea, -2px 0 #00ffea, 0 0 8px #ff00ea",
                transform: `translateX(${Math.random() > 0.5 ? 3 : -3}px)`,
              }
            : {}
        }
      >
        {char}
      </span>
      {glitching && (
        <>
          <span
            className="absolute inset-0 text-pink-500 opacity-70 z-0"
            style={{ transform: "translateX(-3px)", clipPath: "inset(20% 0 50% 0)" }}
          >
            {char}
          </span>
          <span
            className="absolute inset-0 text-cyan-400 opacity-70 z-0"
            style={{ transform: "translateX(3px)", clipPath: "inset(55% 0 10% 0)" }}
          >
            {char}
          </span>
        </>
      )}
    </motion.span>
  );
}

// ── Floating particle ─────────────────────────────────────────────────────────
function Particle({ id }) {
  const size = 2 + Math.random() * 3;
  const colors = ["#6366f1", "#a855f7", "#06b6d4", "#ec4899", "#f59e0b"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const startX = Math.random() * 100;
  const duration = 8 + Math.random() * 12;
  const delay = Math.random() * 10;

  return (
    <motion.div
      key={id}
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size, height: size,
        backgroundColor: color,
        left: `${startX}%`, bottom: "-10px",
        boxShadow: `0 0 ${size * 3}px ${color}`,
      }}
      animate={{
        y: [0, -(600 + Math.random() * 400)],
        x: [0, (Math.random() - 0.5) * 200],
        opacity: [0, 0.8, 0],
        scale: [0.5, 1, 0.2],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeOut" }}
    />
  );
}

// ── Pulsing ring ──────────────────────────────────────────────────────────────
function PulsingRing({ delay = 0 }) {
  return (
    <motion.div
      className="absolute inset-0 rounded-full border-2 border-indigo-500"
      animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
      transition={{ duration: 2, delay, repeat: Infinity, ease: "easeOut" }}
    />
  );
}

// ── Name parts: keep "Hi, I am" on one logical chunk, "Manish" never splits ──
// We render the name in two whitespace-nowrap spans so "Manish" never breaks.
const NAME_PREFIX = "Hi, I am ";   // always on its own span
const NAME_MAIN   = "Manish";      // never breaks

export default function Portfolio() {
  const role = useTypewriter(ROLES);
  const particles = Array.from({ length: 28 }, (_, i) => i);

  return (
    <div
      id="home"
      className="relative bg-black text-white min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-16 gap-10 overflow-hidden"
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Radial glow blobs */}
      <motion.div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)" }}
        animate={{ x: [-40, 40, -40], y: [-20, 50, -20] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)" }}
        animate={{ x: [40, -40, 40], y: [20, -50, 20] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((id) => <Particle key={id} id={id} />)}
      </div>

      {/* ── LEFT: Text ── */}
      <div className="relative z-10 w-full md:w-1/2 space-y-6 text-center md:text-left">

        {/* 
          FIX: Name wrapping
          - Wrap the whole h1 in a flex-wrap container
          - "Hi, I am " and "Manish" are separate whitespace-nowrap spans
          - So they wrap as complete words — "Manish" will NEVER split mid-word
        */}
        <h1
          className="text-4xl md:text-6xl font-black leading-tight tracking-tight select-none"
          style={{ fontFamily: "'Courier New', monospace" }}
        >
          {/* "Hi, I am " prefix — rendered normally, spaces included */}
          <span style={{ whiteSpace: "nowrap" }}>
            {"Hi, I am\u00A0"}
          </span>
          {/* "Manish" — glitch letters wrapped in nowrap so it never splits */}
          <span style={{ whiteSpace: "nowrap", display: "inline-block" }}>
            {NAME_MAIN.split("").map((char, i) => (
              <GlitchLetter key={i} char={char} index={NAME_PREFIX.length + i} />
            ))}
          </span>
        </h1>

        {/* Shimmer underline */}
        <motion.div
          className="h-[2px] w-0 md:mx-0 mx-auto rounded-full"
          style={{
            background: "linear-gradient(90deg, #6366f1, #a855f7, #06b6d4, #6366f1)",
            backgroundSize: "200% 100%",
          }}
          animate={{ width: "80%", backgroundPosition: ["0% 50%", "200% 50%"] }}
          transition={{
            width: { delay: 0.9, duration: 0.8 },
            backgroundPosition: { duration: 2, repeat: Infinity, ease: "linear" },
          }}
        />

        {/* Typewriter role */}
        <div className="text-xl md:text-2xl font-mono h-8 flex items-center gap-2 justify-center md:justify-start">
          <span className="text-indigo-400">&gt;&gt;</span>
          <span className="text-cyan-300">{role}</span>
          <motion.span
            className="inline-block w-[2px] h-6 bg-cyan-300 ml-1"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="text-gray-400 leading-relaxed max-w-md mx-auto md:mx-0 text-sm md:text-base"
        >
          I craft modern, responsive, high-performance websites with clean UI/UX.
          Focused on smooth user experiences and visually stunning designs that leave a lasting impression.
        </motion.p>

        {/* CTA Button */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, type: "spring", stiffness: 200 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative overflow-hidden inline-block px-8 py-3 rounded-xl font-bold text-white text-sm md:text-base tracking-widest uppercase"
          style={{ fontFamily: "'Courier New', monospace", textDecoration: "none" }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(90deg, #6366f1, #a855f7, #06b6d4, #6366f1)",
              backgroundSize: "300% 100%",
            }}
            animate={{ backgroundPosition: ["0% 50%", "300% 50%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <span className="relative z-10">Contact Me</span>
        </motion.a>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          className="flex justify-center md:justify-start gap-5"
        >
          {SOCIALS.map(({ Icon, color, href, label }, i) => (
            <motion.a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4 + i * 0.12 }}
              whileHover={{ scale: 1.3, color, y: -4 }}
              className="text-2xl text-gray-500 transition-colors duration-200"
            >
              <Icon />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* ── RIGHT: Profile image ── */}
      <div className="relative z-10 w-full md:w-1/2 flex justify-center">
        <div className="relative flex items-center justify-center">
          <div className="absolute" style={{ width: "480px", height: "480px" }}>
            <PulsingRing delay={0} />
            <PulsingRing delay={0.7} />
            <PulsingRing delay={1.4} />
          </div>

          {/* orbit dot */}
          <motion.div
            className="absolute w-3 h-3 rounded-full bg-indigo-400 shadow-lg"
            style={{ boxShadow: "0 0 12px #6366f1" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute" style={{ top: "-120px", left: "0" }}>
              <div className="w-3 h-3 rounded-full bg-indigo-400" />
            </div>
          </motion.div>

          {/* photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 140 }}
            whileHover={{ scale: 1.04 }}
            className="rounded-full overflow-hidden border-4 border-indigo-600 relative"
            style={{
              width: "360px",
              height: "360px",
              boxShadow:
                "0 0 0 6px rgba(99,102,241,0.2), 0 0 60px rgba(99,102,241,0.5), 0 0 120px rgba(168,85,247,0.25)",
            }}
          >
            {/* scanline overlay */}
            <motion.div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                background:
                  "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
              }}
              animate={{ backgroundPositionY: ["0px", "40px"] }}
              transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
            />
            {/* colour grade overlay */}
            <motion.div
              className="absolute inset-0 z-10 pointer-events-none mix-blend-color"
              animate={{ opacity: [0, 0.15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ background: "linear-gradient(135deg,#6366f1,#a855f7)" }}
            />
            <img
              src={profile}
              alt="Manish"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
