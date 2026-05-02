import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-16 py-20 bg-black overflow-hidden"
    >
      {/* Background glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)",
          top: "10%",
          left: "10%",
        }}
        animate={{ x: [-40, 40, -40], y: [-20, 30, -20] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)",
          bottom: "10%",
          right: "10%",
        }}
        animate={{ x: [40, -40, 40], y: [20, -30, 20] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl w-full">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-black text-center mb-12 tracking-widest uppercase"
          style={{
            fontFamily: "'Courier New', monospace",
            background:
              "linear-gradient(90deg,#f97316,#ec4899,#a855f7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          About Me
        </motion.h2>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative p-8 md:p-12 rounded-2xl backdrop-blur-xl"
          style={{
            background: "rgba(10,10,20,0.6)",
            border: "1px solid rgba(249,115,22,0.2)",
            boxShadow:
              "0 0 40px rgba(249,115,22,0.08), 0 0 80px rgba(168,85,247,0.08)",
          }}
        >

          {/* animated border glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background:
                "linear-gradient(120deg, transparent, rgba(249,115,22,0.3), transparent)",
            }}
            animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />

          {/* Text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-300 leading-relaxed text-sm md:text-base"
          >
           <p className="text-gray-400 leading-relaxed max-w-2xl">
  I am Manish Kamboj from a small village Manewala in Sri Ganganagar, Rajasthan. 
  I am a passionate <span className="text-orange-400">Frontend Developer</span> 
  who loves building modern and interactive web applications.
  
  <br /><br />
  
  I specialize in <span className="text-purple-400">React</span> and 
  <span className="text-pink-400"> Tailwind CSS</span>, creating visually 
  appealing and highly responsive user interfaces.
  
  <br /><br />
  
  My focus is on delivering smooth user experiences, clean code, and 
  performance-driven solutions. I enjoy experimenting with animations, 
  creative UI concepts, and bringing ideas to life through code.
  
  <br /><br />
  
  I am continuously learning new technologies and improving my skills by 
  building real-world frontend projects and staying updated with the latest 
  trends in web development.
</p>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}