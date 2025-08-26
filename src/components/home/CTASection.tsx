"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section
      aria-label="Call to Action"
      className="py-20 px-6 md:px-12 lg:px-20 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-4xl font-extrabold text-[#1e3d59] mb-4">
          Ready to Switch to Solar?
        </h2>
        <p className="text-lg text-[#1e3d59] mb-8">
          Let’s discuss how solar energy can save you money and provide reliable, clean energy for your home or business.
        </p>
        <motion.a
          href="/contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block bg-orange-400 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:bg-orange-500 transition"
        >
          Let’s Talk
        </motion.a>
      </motion.div>
    </section>
  );
}
