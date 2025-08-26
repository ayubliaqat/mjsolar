"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo Text */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-bold text-[#1e3d59] tracking-wide"
        >
          <Link href="/" aria-label="MJ Solar Home">
            MJ Solar
          </Link>
        </motion.h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex">
          <ul className="flex space-x-8 text-[#1e3d59] font-medium">
            {["Home", "About", "Services", "Projects", "Contact"].map(
              (item) => (
                <motion.li
                  key={item}
                  whileHover={{ scale: 1.1, y: -2 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Link
                    href={`/${item === "Home" ? "" : item.toLowerCase()}`}
                    className="hover:text-blue-600 transition-colors"
                    aria-label={`Go to ${item} page`}
                  >
                    {item}
                  </Link>
                </motion.li>
              )
            )}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#1e3d59]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-2/3 bg-white shadow-lg md:hidden z-40"
          >
            <ul className="flex flex-col items-start space-y-6 mt-20 px-6 text-lg font-medium text-[#1e3d59]">
              {["Home", "About", "Services", "Projects", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`/${item === "Home" ? "" : item.toLowerCase()}`}
                      className="hover:text-blue-600 transition-colors"
                      onClick={() => setIsOpen(false)}
                      aria-label={`Go to ${item} page`}
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
