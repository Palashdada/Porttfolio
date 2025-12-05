import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import PROJECTS from "../data/projects";

export default function Projects() {
  const navigate = useNavigate();

  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
        My Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.id}
            className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            onClick={() => navigate(`/projects/${p.id}`)}
          >
            {/* Project Image */}
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center px-4">
              <h3 className="text-white text-xl font-semibold mb-3">
                {p.name}
              </h3>

              {/* Tech Stack Icons */}
              <div className="flex gap-3 mb-4 flex-wrap justify-center">
                {p.tech?.map((Icon, idx) => (
                  <Icon key={idx} className="text-white text-2xl" />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation(); // Prevent outer div click
                  navigate(`/projects/${p.id}`);
                }}
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium shadow-md"
              >
                View Project
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
