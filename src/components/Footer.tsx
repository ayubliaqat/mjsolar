"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white shadow-md py-12">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-[#1e3d59]">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold mb-3">MJ Solar</h2>
          <p className="text-sm leading-relaxed">
            MJ Solar provides innovative and sustainable solar energy
            solutions to power a brighter future with clean, renewable energy.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className="relative inline-block hover:text-orange-400 transition"
              >
                Home
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="relative inline-block hover:text-orange-400 transition"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="relative inline-block hover:text-orange-400 transition"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/projects"
                className="relative inline-block hover:text-orange-400 transition"
              >
                Projects
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Services</h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/residential"
                className="relative inline-block hover:text-orange-400 transition"
              >
                Residential
              </Link>
            </li>
            <li>
              <Link
                href="/commercial"
                className="relative inline-block hover:text-orange-400 transition"
              >
                Commercial
              </Link>
            </li>
            <li>
              <Link
                href="/industrial"
                className="relative inline-block hover:text-orange-400 transition"
              >
                Industrial
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: info@mjsolar.com</li>
            <li>Phone: +123 456 7890</li>
            <li>Location: 123 Solar Street, Green City</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 mt-8 pt-6 text-center text-sm text-[#1e3d59]">
        © {new Date().getFullYear()} MJ Solar. All rights reserved.
      </div>
    </footer>
  );
}
