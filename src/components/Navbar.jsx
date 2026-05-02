import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

// ── Custom breakpoint: desktop = width >= 1081px ──
const DESKTOP_BP = 1081;

export default function Navbar() {
  const [active, setActive]       = useState("Home");
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [hovered, setHovered]     = useState(null);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= DESKTOP_BP : true
  );

  // scroll → background change
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll → active section highlight
  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "contact"];
    const handleScroll = () => {
      let current = "home";
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 120) {
          current = id;
        }
      });
      setActive(current.charAt(0).toUpperCase() + current.slice(1));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // resize → close menu on desktop, update isDesktop flag
  useEffect(() => {
    const onResize = () => {
      const desktop = window.innerWidth >= DESKTOP_BP;
      setIsDesktop(desktop);
      if (desktop) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleHomeClick = (e) => {
    e.preventDefault();
    setActive("Home");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (link) => {
    setActive(link);
    setMenuOpen(false);
  };

  // navbar height changes with breakpoint
  const navbarHeight = isDesktop ? 80 : 64;

  return (
    <>
      <style>{`
        @keyframes borderSlide {
          0%   { background-position: 100% 100%, 0% 50%; }
          100% { background-position: 100% 100%, 300% 50%; }
        }
        @keyframes btnSlide {
          0%   { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }
      `}</style>

      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, type: "spring", stiffness: 120 }}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 50,
          transition: "all 0.3s",
          background: scrolled ? "rgba(5,5,10,0.95)" : "rgba(5,5,10,0.65)",
          backdropFilter: "blur(18px)",
          borderBottom: scrolled
            ? "1px solid rgba(249,115,22,0.2)"
            : "1px solid rgba(249,115,22,0.07)",
          boxShadow: scrolled ? "0 4px 40px rgba(249,115,22,0.1)" : "none",
        }}
      >
        {/* top shimmer line */}
        <motion.div
          style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "2px",
            background: "linear-gradient(90deg, transparent, #f97316, #ec4899, #a855f7, transparent)",
            backgroundSize: "300% 100%",
          }}
          animate={{ backgroundPosition: ["0% 50%", "300% 50%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />

        <div
          style={{
            width: "100%",
            padding: isDesktop ? "0 56px" : "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: `${navbarHeight}px`,
          }}
        >
          {/* ══ LOGO ══ */}
          <motion.a
            href="#home"
            onClick={handleHomeClick}
            style={{ position: "relative", userSelect: "none", flexShrink: 0 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "2px solid transparent",
                backgroundImage:
                  "linear-gradient(#05050a, #05050a), linear-gradient(90deg,#f97316,#ec4899,#a855f7,#f97316)",
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
                backgroundSize: "100%, 300% 100%",
                animation: "borderSlide 3s linear infinite",
              }}
            >
              <span
                style={{
                  background: "linear-gradient(90deg,#f97316,#ec4899,#a855f7)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: "'Arial Black', 'Arial', sans-serif",
                  fontWeight: 900,
                  fontSize: isDesktop ? "1.25rem" : "1rem",
                  letterSpacing: "0.1em",
                  whiteSpace: "nowrap",
                  textTransform: "uppercase",
                }}
              >
                MANISH KAMBOJ
              </span>
            </span>
          </motion.a>

          {/* ══ DESKTOP NAV LINKS (only when >= 1081px) ══ */}
          {isDesktop && (
            <ul
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                listStyle: "none",
                margin: 0,
                padding: 0,
                fontFamily: "'Arial', sans-serif",
              }}
            >
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <motion.a
                    href={`#${link.toLowerCase()}`}
                    onClick={link === "Home" ? handleHomeClick : () => handleNavClick(link)}
                    onHoverStart={() => setHovered(link)}
                    onHoverEnd={() => setHovered(null)}
                    style={{
                      position: "relative",
                      display: "block",
                      padding: "10px 20px",
                      fontWeight: "bold",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: active === link ? "#fff" : "#9ca3af",
                      fontSize: "1rem",
                      textDecoration: "none",
                    }}
                    whileHover={{ color: "#fff" }}
                  >
                    <AnimatePresence>
                      {(active === link || hovered === link) && (
                        <motion.span
                          layoutId="nav-pill"
                          style={{
                            position: "absolute", inset: 0,
                            borderRadius: "8px",
                            background: active === link
                              ? "linear-gradient(135deg,rgba(249,115,22,0.2),rgba(236,72,153,0.15))"
                              : "rgba(249,115,22,0.08)",
                            border: active === link
                              ? "1px solid rgba(249,115,22,0.4)"
                              : "1px solid rgba(249,115,22,0.15)",
                          }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </AnimatePresence>
                    <span style={{ position: "relative", zIndex: 10 }}>{link}</span>
                    {active === link && (
                      <motion.span
                        layoutId="active-dot"
                        style={{
                          position: "absolute",
                          bottom: "-4px",
                          left: "50%",
                          transform: "translateX(-50%)",
                          width: "6px", height: "6px",
                          borderRadius: "50%",
                          background: "#f97316",
                          boxShadow: "0 0 8px #f97316",
                        }}
                      />
                    )}
                  </motion.a>
                </li>
              ))}
            </ul>
          )}

          {/* ══ RIGHT — Hire Me (desktop) + Hamburger (tablet/mobile) ══ */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexShrink: 0 }}>

            {/* Hire Me — desktop only (>= 1081px) */}
            {isDesktop && (
              <motion.a
                href="#contact"
                onClick={() => handleNavClick("Contact")}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  padding: "12px 32px",
                  borderRadius: "12px",
                  fontFamily: "'Arial Black', sans-serif",
                  fontWeight: 900,
                  fontSize: "1rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#fff",
                  textDecoration: "none",
                  display: "block",
                }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <div
                  style={{
                    position: "absolute", inset: 0, borderRadius: "12px",
                    background: "linear-gradient(90deg,#f97316,#ec4899,#a855f7,#f97316)",
                    backgroundSize: "300% 100%",
                    animation: "btnSlide 3s linear infinite",
                  }}
                />
                <span style={{ position: "relative", zIndex: 10 }}>Hire Me</span>
              </motion.a>
            )}

            {/* Hamburger — tablet & mobile (< 1081px) */}
            {!isDesktop && (
              <button
                style={{
                  display: "flex", flexDirection: "column",
                  justifyContent: "center", alignItems: "center",
                  width: "40px", height: "40px",
                  gap: "6px", background: "none",
                  border: "none", cursor: "pointer", outline: "none",
                }}
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Toggle menu"
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    style={{
                      display: "block", height: "2px", borderRadius: "9999px",
                      background: "#f97316", originX: 0.5,
                      width: i === 1 ? "20px" : "30px",
                    }}
                    animate={
                      menuOpen
                        ? i === 0 ? { rotate: 45,  y: 8,  width: "30px" }
                        : i === 1 ? { opacity: 0,         width: "30px" }
                        :           { rotate: -45, y: -8, width: "30px" }
                        : { rotate: 0, y: 0, opacity: 1, width: i === 1 ? "20px" : "30px" }
                    }
                    transition={{ duration: 0.25 }}
                  />
                ))}
              </button>
            )}
          </div>
        </div>
      </motion.nav>

      {/* ══ Tablet / Mobile Dropdown Menu ══ */}
      <AnimatePresence>
        {menuOpen && !isDesktop && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20, scaleY: 0.9 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -20, scaleY: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              position: "fixed",
              top: `${navbarHeight}px`,
              left: 0, right: 0,
              zIndex: 40,
              padding: "12px 20px 20px",
              background: "rgba(5,5,10,0.98)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(249,115,22,0.2)",
              transformOrigin: "top",
            }}
          >
            <ul style={{
              display: "flex", flexDirection: "column", gap: "4px",
              listStyle: "none", margin: 0, padding: 0,
              fontFamily: "'Arial', sans-serif",
            }}>
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={link === "Home" ? handleHomeClick : () => handleNavClick(link)}
                    style={{
                      display: "flex", alignItems: "center", gap: "12px",
                      padding: "14px 20px", borderRadius: "12px",
                      fontWeight: "bold", letterSpacing: "0.1em",
                      textTransform: "uppercase", textDecoration: "none",
                      fontSize: "1rem",
                      color: active === link ? "#fff" : "#9ca3af",
                      background: active === link
                        ? "linear-gradient(135deg,rgba(249,115,22,0.18),rgba(236,72,153,0.12))"
                        : "transparent",
                      border: active === link
                        ? "1px solid rgba(249,115,22,0.35)"
                        : "1px solid transparent",
                      transition: "all 0.15s",
                    }}
                  >
                    <span
                      style={{
                        width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0,
                        background: active === link ? "#f97316" : "#374151",
                        boxShadow: active === link ? "0 0 8px #f97316" : "none",
                      }}
                    />
                    {link}
                  </a>
                </motion.li>
              ))}

              {/* Hire Me in dropdown */}
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.07 }}
                style={{ marginTop: "12px" }}
              >
                <a
                  href="#contact"
                  onClick={() => handleNavClick("Contact")}
                  style={{
                    position: "relative", overflow: "hidden",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    width: "100%", padding: "14px 0", borderRadius: "12px",
                    fontFamily: "'Arial Black', sans-serif", fontWeight: 900,
                    fontSize: "1rem", letterSpacing: "0.12em",
                    textTransform: "uppercase", color: "#fff", textDecoration: "none",
                  }}
                >
                  <div
                    style={{
                      position: "absolute", inset: 0, borderRadius: "12px",
                      background: "linear-gradient(90deg,#f97316,#ec4899,#a855f7,#f97316)",
                      backgroundSize: "300% 100%",
                      animation: "btnSlide 3s linear infinite",
                    }}
                  />
                  <span style={{ position: "relative", zIndex: 10 }}>Hire Me</span>
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {menuOpen && !isDesktop && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed", inset: 0, zIndex: 30,
              background: "rgba(0,0,0,0.5)",
            }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
