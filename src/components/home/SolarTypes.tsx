// src/components/home/SolarTypesCard.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiSun, FiHexagon, FiLayers } from "react-icons/fi";

export default function SolarTypesCard() {
  const solarPanels = [
    {
      title: "Monocrystalline",
      description:
        "High-efficiency panels made from single-crystal silicon, perfect for limited roof space.",
      href: "/solar/monocrystalline",
      icon: <FiSun size={32} className="text-orange-400 mb-2" />,
    },
    {
      title: "Polycrystalline",
      description:
        "Cost-effective panels made from multi-crystal silicon, ideal for larger installations.",
      href: "/solar/polycrystalline",
      icon: <FiHexagon size={32} className="text-orange-400 mb-2" />,
    },
    {
      title: "Thin-Film",
      description:
        "Lightweight and flexible panels, perfect for unconventional surfaces.",
      href: "/solar/thin-film",
      icon: <FiLayers size={32} className="text-orange-400 mb-2" />,
    },
  ];

  return (
    <section
      aria-label="Types of Solar Panels We Use"
      className="bg-white py-20 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-[#1e3d59]">
          Types of <span className="text-orange-400">Solar Panels</span>
        </h2>
        <p className="mt-4 text-lg text-[#1e3d59]">
          Explore the solar technologies we offer for homes and businesses.
        </p>
      </div>

      {/* Outer Card */}
      <div className="bg-white rounded-2xl shadow-neumorphic p-8 flex flex-col gap-12">
        {solarPanels.map((panel, index) => {
          const isEven = index % 2 === 1;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                isEven ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Text */}
              <div className="md:w-1/2 text-center md:text-left">
                <h3 className="text-2xl font-semibold text-[#1e3d59] mb-3">
                  {panel.title}
                </h3>
                <p className="text-[#1e3d59] mb-4">{panel.description}</p>
                <Link
                  href={panel.href}
                  className="text-orange-400 font-semibold hover:underline transition"
                >
                  Read More →
                </Link>
              </div>

              {/* Icon/Image */}
              <div className="md:w-1/2 flex justify-center">
                <div className="bg-white rounded-2xl shadow-neumorphic p-8 flex items-center justify-center">
                  {panel.icon}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
