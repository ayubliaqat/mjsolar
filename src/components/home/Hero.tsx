// src/components/home/Hero.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      aria-label="Hero Section"
      className="relative bg-white py-20 px-6 md:px-12 lg:px-20"
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl text-center md:text-left"
        >
          {/* Headline */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1e3d59] leading-tight">
            Solar Energy, <span className="text-orange-400">Smart Living</span>
          </h1>

          {/* Short Description */}
          <p className="mt-4 text-lg text-[#1e3d59]">
            Reliable solar installation and smart energy solutions for a greener
            tomorrow.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            {/* Orange Text Button */}
            <button className="bg-white text-orange-400 px-6 py-3 rounded-2xl shadow-neumorphic hover:shadow-neumorphic-hover hover:underline transition font-semibold text-lg">
              Let&apos;s Talk
            </button>

            {/* Dark Text Button */}
            <button className="bg-white text-[#1e3d59] border border-[#1e3d59] px-6 py-3 rounded-2xl shadow-neumorphic hover:shadow-neumorphic-hover hover:underline transition font-semibold text-lg">
              Our Services
            </button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <Image
            src="/assets/solar.png"
            alt="Solar Panels Installation"
            width={500}
            height={400}
            className="rounded-2xl shadow-lg"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
