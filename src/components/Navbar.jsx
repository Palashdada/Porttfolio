import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import USER from "../data/user";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b shadow-sm"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold">
            {USER.name}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center font-medium">
            <a href="#home" className="hover:text-indigo-600 duration-200">
              Home
            </a>
            <a href="#about" className="hover:text-indigo-600 duration-200">
              About
            </a>
            <a href="#skills" className="hover:text-indigo-600 duration-200">
              Skills
            </a>
            <a href="#projects" className="hover:text-indigo-600 duration-200">
              Projects
            </a>
            <a href="#contact" className="hover:text-indigo-600 duration-200">
              Contact
            </a>
          </div>

          {/* Mobile Toggle Button */}
          <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <motion.div
            className="md:hidden flex flex-col space-y-4 py-4 bg-white"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <a href="#home" onClick={() => setOpen(false)}>
              Home
            </a>
            <a href="#about" onClick={() => setOpen(false)}>
              About
            </a>
            <a href="#skills" onClick={() => setOpen(false)}>
              Skills
            </a>
            <a href="#projects" onClick={() => setOpen(false)}>
              Projects
            </a>
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
