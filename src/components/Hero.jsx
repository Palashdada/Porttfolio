import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import USER from "../data/user";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <header
      id="home"
      className="relative max-w-7xl mx-auto px-6 md:px-12 py-20 grid md:grid-cols-2 gap-10 items-center overflow-hidden"
    >
      {/* Subtle floating background circles */}
      <motion.div
        className="absolute -top-20 -left-20 w-48 h-48 bg-indigo-200 rounded-full opacity-20 animate-bounce-slow"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.div
        className="absolute -bottom-20 -right-24 w-64 h-64 bg-pink-200 rounded-full opacity-20 animate-bounce-slow"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse" }}
      />

      {/* Text Section */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          {USER.name}
        </h1>

        {/* Typing animation for roles */}
        <p className="text-2xl md:text-3xl text-indigo-600 font-medium mb-6 min-h-[3rem]">
          <Typewriter
            words={USER.roles} // ["Frontend Developer", "React Enthusiast", "UI Designer"]
            loop={0} // infinite
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1200}
          />
        </p>

        {/* Resume button */}
        <motion.a
          href={USER.resume}
          download
          className="inline-block bg-indigo-600 text-white font-semibold px-7 py-3 rounded-lg shadow-lg hover:bg-indigo-700 transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Download Resume
        </motion.a>

        {/* Social Icons */}
        <div className="flex mt-6 gap-5">
          <motion.a
            href={USER.github}
            target="_blank"
            whileHover={{ scale: 1.2 }}
            className="text-gray-700 hover:text-gray-900 text-3xl transition-colors"
          >
            <FaGithub />
          </motion.a>
          <motion.a
            href={USER.linkedin}
            target="_blank"
            whileHover={{ scale: 1.2 }}
            className="text-blue-600 hover:text-blue-800 text-3xl transition-colors"
          >
            <FaLinkedin />
          </motion.a>
        </div>
      </motion.div>

      {/* Image Section */}
      <motion.div
        className="flex justify-center md:justify-end"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
      >
        <motion.img
          src={USER.photo}
          alt="Me"
          className="w-64 h-64 md:w-72 md:h-72 rounded-2xl shadow-2xl object-cover border-4 border-indigo-100"
          whileHover={{ scale: 1.05, y: -10 }}
        />
      </motion.div>
    </header>
  );
}
