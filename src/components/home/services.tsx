// src/components/home/Services.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiHome, FiBriefcase, FiCpu } from "react-icons/fi";

export default function Services() {
  const services = [
    {
      title: "Residential",
      description:
        "Expert solar solutions for homes, reducing electricity bills and promoting a green lifestyle.",
      href: "/residential",
      icon: <FiHome size={32} className="text-orange-400 mb-4" />,
    },
    {
      title: "Commercial",
      description:
        "Efficient solar systems for businesses, saving costs and enhancing sustainability efforts.",
      href: "/commercial",
      icon: <FiBriefcase size={32} className="text-orange-400 mb-4" />,
    },
    {
      title: "Industrial",
      description:
        "Robust solar solutions for large-scale industrial operations with maximum efficiency.",
      href: "/industrial",
      icon: <FiCpu size={32} className="text-orange-400 mb-4" />,
    },
  ];

  return (
    <section
      className="bg-white py-20 px-6 md:px-12 lg:px-20"
      aria-label="Our Services"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-[#1e3d59]">
          Solar Installation <span className="text-orange-400">Services</span>
        </h2>
        <p className="mt-4 text-lg text-[#1e3d59]">
          Explore our range of solar energy solutions tailored for every need.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -5,
              boxShadow:
                "10px 10px 20px #d9d9d9, -10px -10px 20px #ffffff",
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-neumorphic flex flex-col justify-between items-center text-center"
          >
            {/* Icon */}
            {service.icon}

            <h3 className="text-2xl font-semibold text-[#1e3d59] mb-4">
              {service.title}
            </h3>
            <p className="text-[#1e3d59] mb-6">{service.description}</p>
            <Link
              href={service.href}
              className="mt-auto text-orange-400 font-semibold hover:underline transition"
            >
              Read More →
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
