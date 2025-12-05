import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import PROJECTS from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = PROJECTS.find((pr) => pr.id === id);

  if (!p) {
    return (
      <section className="max-w-4xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
        <button
          onClick={() => navigate("/")}
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
        >
          Go Back
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/" className="underline text-indigo-600 hover:text-indigo-800">
        ← Back to Home
      </Link>

      <motion.div
        className="mt-6 bg-white rounded-2xl shadow-lg overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Project Image */}
        <img
          src={p.image}
          alt={p.name}
          className="w-full h-64 md:h-96 object-cover"
        />

        {/* Project Info */}
        <div className="p-6">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">{p.name}</h2>
          <p className="text-gray-700 mb-4">{p.description}</p>

          {/* Tech Stack */}
          {p.tech && p.tech.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-6">
              {p.tech.map((Icon, idx) => (
                <Icon key={idx} className="text-indigo-600 text-2xl" />
              ))}
            </div>
          )}

          {/* Project Link */}
          {p.link && (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition-colors"
            >
              View Project
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}
