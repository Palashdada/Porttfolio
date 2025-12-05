import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="max-w-6xl mx-auto px-6 py-12"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="text-2xl font-bold"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        About Me
      </motion.h2>

      <motion.p
        className="mt-4 text-gray-700"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        I began my programming journey with a deep curiosity about how websites
        work and a strong desire to build things that people can actually use.
        Over time, I became passionate about web development — especially modern
        Frontend technologies like React, Tailwind CSS, and responsive UI
        design. I’m currently a learner at Programming Hero, continuously
        improving my skills through hands-on projects, assignments, and
        real-world problem solving. I enjoy creating clean, functional
        interfaces and turning ideas into working applications. Beyond coding, I
        love learning new tools, experimenting with UI animations, and exploring
        how to make websites faster and more user-friendly. I’m also interested
        in expanding into full-stack development in the future. When I’m not
        programming, I enjoy relaxing, exploring new tech content, improving my
        skills step-by-step, and keeping myself focused on becoming a better
        developer every day. My goal is simple: Keep growing, keep building, and
        become a high-quality Frontend Developer ready for professional work.
      </motion.p>
    </motion.section>
  );
}
