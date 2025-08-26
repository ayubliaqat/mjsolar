// src/components/home/WhyChooseUs.tsx
"use client";

import { motion } from "framer-motion";
import { FiAward, FiShield, FiTrendingUp } from "react-icons/fi";

export default function WhyChooseUs() {
  const benefits = [
    {
      title: "Certified Installers",
      description: "Our team consists of certified solar professionals ensuring top-quality installation.",
      icon: <FiAward size={32} className="text-orange-400" />,
    },
    {
      title: "High Efficiency",
      description: "We use the latest solar technology to maximize energy output and savings.",
      icon: <FiTrendingUp size={32} className="text-orange-400" />,
    },
    {
      title: "Reliable & Durable",
      description: "Our solar solutions are built to last with minimal maintenance required.",
      icon: <FiShield size={32} className="text-orange-400" />,
    },
  ];

  return (
    <section
      aria-label="Why Choose Us"
      className="bg-white py-20 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-[#1e3d59]">
          Why Choose<span className="text-orange-400"> Us?</span>
        </h2>
        <p className="mt-4 text-lg text-[#1e3d59]">
          Discover the benefits of choosing MJ Solar for your solar energy needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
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
            className="bg-white rounded-2xl p-6 shadow-neumorphic flex flex-col items-center text-center"
          >
            <div className="mb-4">{benefit.icon}</div>
            <h3 className="text-2xl font-semibold text-[#1e3d59] mb-3">
              {benefit.title}
            </h3>
            <p className="text-[#1e3d59]">{benefit.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
