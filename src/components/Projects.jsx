import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Employee Admin Dashboard",
    desc: "A frontend-based admin dashboard to manage employee details, track work progress, and visualize data with a clean UI. Fully responsive and user-friendly interface.",
    tech: ["React", "Tailwind CSS", "JavaScript"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-16 py-20 bg-black overflow-hidden"
    >
      {/* Background glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)",
          top: "10%",
          left: "10%",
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
              "linear-gradient(90deg,#ec4899,#a855f7,#6366f1)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Projects
        </motion.h2>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="p-6 rounded-xl backdrop-blur-xl relative overflow-hidden"
              style={{
                background: "rgba(10,10,20,0.6)",
                border: "1px solid rgba(236,72,153,0.2)",
                boxShadow:
                  "0 0 30px rgba(236,72,153,0.1), 0 0 60px rgba(168,85,247,0.08)",
              }}
            >

              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(236,72,153,0.2), rgba(168,85,247,0.2), rgba(99,102,241,0.2))",
                }}
              />

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 text-pink-400">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {project.desc}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-md"
                    style={{
                      background: "rgba(168,85,247,0.2)",
                      border: "1px solid rgba(168,85,247,0.3)",
                      color: "#c4b5fd",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}