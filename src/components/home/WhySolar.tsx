"use client";

import { motion } from "framer-motion";
import { FiDollarSign, FiActivity, FiZap } from "react-icons/fi"; // FiActivity instead of FiLeaf

export default function WhySolar() {
  const benefits = [
    {
      icon: <FiDollarSign size={32} className="text-orange-400 mb-2" />,
      title: "Save Money",
      description:
        "Reduce your electricity bills with reliable solar energy for years to come.",
    },
    {
      icon: <FiActivity size={32} className="text-orange-400 mb-2" />, // replaced
      title: "Eco-Friendly",
      description:
        "Harness clean energy and reduce your carbon footprint effectively.",
    },
    {
      icon: <FiZap size={32} className="text-orange-400 mb-2" />,
      title: "Reliable Energy",
      description:
        "Enjoy uninterrupted energy supply with modern solar installation technology.",
    },
  ];

  return (
    <section
      aria-label="Why Solar Energy"
      className="bg-white py-20 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-[#1e3d59]">Why Solar?</h2>
        <h3 className="text-2xl font-semibold text-orange-400 mt-2">
          One Time Investment. Lifetime Savings.
        </h3>
        <p className="mt-4 text-lg text-[#1e3d59]">
          With reduced costs & improved technology, now is the time to go solar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="bg-white rounded-2xl shadow-neumorphic p-6 text-center flex flex-col items-center hover:shadow-neumorphic-hover transition"
          >
            {benefit.icon}
            <h4 className="text-xl font-semibold text-[#1e3d59] mb-2">
              {benefit.title}
            </h4>
            <p className="text-[#1e3d59]">{benefit.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
