import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const INFO = [
  {
    icon: <FaEnvelope size={24} />,
    label: "Email",
    value: "Kambojmanish245@gmail.com",
    color: "#06b6d4",
    glow: "rgba(6,182,212,0.3)",
    href: "mailto:Kambojmanish245@gmail.com",
  },
  {
    icon: <FaPhone size={24} />,
    label: "Phone",
    value: "+91 7690965475",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.3)",
    href: "tel:+917690965475",
  },
  {
    icon: <FaMapMarkerAlt size={24} />,
    label: "Location",
    value: "Sriganganagar, Rajasthan",
    color: "#ec4899",
    glow: "rgba(236,72,153,0.3)",
    href: null,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-16 py-20 bg-black overflow-hidden"
    >
      {/* Background glow blobs */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
          top: "10%", right: "10%",
        }}
        animate={{ x: [-30, 30, -30], y: [-20, 30, -20] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)",
          bottom: "10%", left: "5%",
        }}
        animate={{ x: [20, -20, 20], y: [15, -15, 15] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-black text-center mb-4 uppercase tracking-widest"
          style={{
            fontFamily: "'Courier New', monospace",
            background: "linear-gradient(90deg,#06b6d4,#a855f7,#ec4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Contact Me
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-gray-400 text-center mb-14 leading-relaxed"
        >
          Feel free to reach out for collaborations, freelance work, or just a friendly chat.
        </motion.p>

        {/* Info Cards */}
        <div className="flex flex-col gap-6">
          {INFO.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ scale: 1.03, y: -3 }}
            >
              {item.href ? (
                <a href={item.href} style={{ textDecoration: "none" }}>
                  <Card item={item} />
                </a>
              ) : (
                <Card item={item} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ item }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        padding: "24px 28px",
        borderRadius: "16px",
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${item.color}33`,
        boxShadow: `0 0 24px ${item.glow}`,
        backdropFilter: "blur(10px)",
        cursor: item.href ? "pointer" : "default",
        transition: "border-color 0.3s",
      }}
    >
      {/* Icon circle */}
      <div
        style={{
          width: "52px", height: "52px",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
          background: `${item.color}18`,
          border: `1.5px solid ${item.color}55`,
          color: item.color,
          boxShadow: `0 0 16px ${item.glow}`,
        }}
      >
        {item.icon}
      </div>

      {/* Text */}
      <div>
        <p style={{ color: item.color, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "4px" }}>
          {item.label}
        </p>
        <p style={{ color: "#e5e7eb", fontSize: "1.05rem", fontWeight: 500 }}>
          {item.value}
        </p>
      </div>
    </div>
  );
}
