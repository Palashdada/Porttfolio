import React, { useState } from "react";
import { motion } from "framer-motion";
import * as emailjs from "@emailjs/browser"; // Vite-safe import
import USER from "../data/user";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Replace with your EmailJS IDs
    const SERVICE_ID = "service_9qcxo9b";
    const TEMPLATE_ID = "template_nopcjwu";
    const PUBLIC_KEY = "uOabJtCGjzfUlrW58";

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          setSubmitted(true);
          setFormData({ name: "", email: "", message: "" });
          setTimeout(() => setSubmitted(false), 5000); // Hide success message after 5s
        },
        (err) => {
          console.error("FAILED...", err);
          setError("Oops! Something went wrong. Try again later.");
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-center text-gray-900 mb-6">
        Contact Me
      </h2>
      <p className="text-center text-gray-700 mb-12">
        Have a question or want to work together? You can email me directly at{" "}
        <a
          href={`mailto:${USER.email}`}
          className="text-indigo-600 hover:underline"
        >
          {USER.email}
        </a>{" "}
        or use the contact form below.
      </p>

      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-green-600 text-center font-medium"
        >
          Thank you! Your message has been sent.
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-red-600 text-center font-medium"
        >
          {error}
        </motion.div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 flex flex-col gap-6"
      >
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your Email"
          required
          className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your Message"
          required
          rows="5"
          className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`bg-indigo-600 text-white font-medium rounded-lg px-6 py-3 shadow-md transition-colors ${
            loading ? "opacity-50 cursor-not-allowed" : "hover:bg-indigo-700"
          }`}
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Message"}
        </motion.button>
      </form>
    </section>
  );
}
