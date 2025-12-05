import React from "react";
import USER from "../data/user";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-8 mt-12 shadow-inner">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-gray-600 text-sm md:text-base">
          © {new Date().getFullYear()} {USER.name}. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex gap-4">
          {USER.github && (
            <a
              href={USER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 transition-colors text-xl"
            >
              <FaGithub />
            </a>
          )}
          {USER.linkedin && (
            <a
              href={USER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 transition-colors text-xl"
            >
              <FaLinkedin />
            </a>
          )}
          {USER.twitter && (
            <a
              href={USER.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-600 transition-colors text-xl"
            >
              <FaTwitter />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
