import React from "react";
import { motion } from "framer-motion";

const skills = {
  Frontend: ["React", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
  Backend: ["Node.js", "Express.js"],
  Database: ["MongoDB", "MySQL"],
  Other: ["Git", "REST APIs", "MERN Stack"],
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-16 py-20 bg-black overflow-hidden"
    >
      {/* Background glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
          top: "10%",
          right: "10%",
        }}
        animate={{ x: [-30, 30, -30], y: [-20, 30, -20] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl w-full">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-center mb-12 uppercase tracking-widest"
          style={{
            fontFamily: "'Courier New', monospace",
            background:
              "linear-gradient(90deg,#6366f1,#a855f7,#06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Skills
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {Object.entries(skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="p-6 rounded-xl backdrop-blur-xl"
              style={{
                background: "rgba(10,10,20,0.6)",
                border: "1px solid rgba(99,102,241,0.2)",
                boxShadow:
                  "0 0 30px rgba(99,102,241,0.08), 0 0 60px rgba(168,85,247,0.08)",
              }}
            >
              {/* Category Title */}
              <h3 className="text-xl font-bold mb-4 text-indigo-400 uppercase tracking-wider">
                {category}
              </h3>

              {/* Skills list */}
              <div className="flex flex-wrap gap-3">
                {items.map((skill, i) => (
               <motion.span
  key={i}
  whileHover={{ scale: 1.12, y: -3 }}
  className="relative px-4 py-2 rounded-lg text-sm font-semibold cursor-default overflow-hidden"
  style={{
    background: "rgba(15,15,30,0.8)",
    border: "1px solid rgba(99,102,241,0.4)",
    color: "#e0e7ff",
    boxShadow: "0 0 10px rgba(99,102,241,0.3)",
  }}
>
  {/* glowing gradient layer */}
  <span
    className="absolute inset-0 opacity-0 hover:opacity-100 transition"
    style={{
      background:
        "linear-gradient(120deg, rgba(99,102,241,0.3), rgba(168,85,247,0.3), rgba(6,182,212,0.3))",
    }}
  />

  {/* text */}
  <span className="relative z-10 tracking-wide">
    {skill}
  </span>
</motion.span>
                ))}
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}