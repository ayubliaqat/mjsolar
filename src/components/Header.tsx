"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md fixed top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image
            src="/assets/logo.png"
            alt="MJ Solar Logo"
            width={100}
            height={80}
            className="object-contain"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex">
          <ul className="flex space-x-8 text-[#1e3d59] font-medium">
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/">Home</Link>
            </li>
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/about">About</Link>
            </li>
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/services">Services</Link>
            </li>
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/projects">Projects</Link>
            </li>
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none text-[#1e3d59]"
          >
            {isOpen ? (
              <span className="text-3xl">&#10005;</span> // X icon
            ) : (
              <span className="text-3xl">&#9776;</span> // Hamburger icon
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col space-y-4 p-4 text-[#1e3d59] font-medium">
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
            </li>
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
            </li>
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/services" onClick={() => setIsOpen(false)}>Services</Link>
            </li>
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/projects" onClick={() => setIsOpen(false)}>Projects</Link>
            </li>
            <li className="hover:text-[#ff7f50] transition-colors duration-300">
              <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
