// src/components/home/WhatWeDo.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function WhatWeDo() {
  const services = [
    {
      title: "Solar EPC Projects",
      description:
        "Turnkey solar installation solutions for residential, commercial, and industrial clients.",
      href: "/services/epc-projects",
      imgSrc: "/assets/epc-projects.jpg",
    },
    {
      title: "Solar PPA / Leasing",
      description:
        "Flexible power purchase agreements to optimize solar investments and reduce upfront costs.",
      href: "/services/ppa-leasing",
      imgSrc: "/assets/ppa-leasing.jpg",
    },
    {
      title: "O&M & After Sales Services",
      description:
        "Comprehensive maintenance to maximize solar system efficiency and lifespan.",
      href: "/services/om-services",
      imgSrc: "/assets/om-services.jpg",
    },
    {
      title: "Energy Sector Consultancy",
      description:
        "Expert guidance for solar and renewable energy projects to achieve optimal results.",
      href: "/services/energy-consultancy",
      imgSrc: "/assets/energy-consultancy.jpg",
    },
    {
      title: "Drone Inspection Services",
      description:
        "Advanced aerial inspection for monitoring, performance assessment, and reporting.",
      href: "/services/drone-inspection",
      imgSrc: "/assets/drone-inspection.jpg",
    },
  ];

  return (
    <section
      aria-label="What We Do"
      className="bg-white py-20 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-[#1e3d59]">
          What We Do
        </h2>
        <p className="mt-4 text-lg text-[#1e3d59]">
          Our expert team delivers comprehensive solar solutions tailored for every need.
        </p>
      </div>

      {/* Outer Card */}
      <div className="bg-white rounded-2xl shadow-neumorphic p-8 flex flex-col gap-12">
        {services.map((service, index) => {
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
                  {service.title}
                </h3>
                <p className="text-[#1e3d59] mb-4">{service.description}</p>
                <Link
                  href={service.href}
                  className="text-orange-400 font-semibold hover:underline transition"
                >
                  Read More →
                </Link>
              </div>

              {/* Image */}
              <div className="md:w-1/2 flex justify-center">
                <Image
                  src={service.imgSrc}
                  alt={service.title}
                  width={500}
                  height={300}
                  className="rounded-2xl shadow-neumorphic"
                  priority
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
