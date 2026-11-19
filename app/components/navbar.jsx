"use client";

import { useState } from "react";
import Link from "next/link";
import { HiBars3, HiXMark } from "react-icons/hi2";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "ABOUT", href: "#about" },
    { label: "EXPERIENCE", href: "#experience" },
    { label: "SKILLS", href: "#skills" },
    { label: "PROJECTS", href: "#projects" },
    { label: "EDUCATION", href: "#education" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="bg-[#0d1224]/80 backdrop-blur-md sticky top-0 z-50 border-b border-[#1f2444]">
      <div className="flex items-center justify-between py-4">
        {/* Brand */}
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className="text-[#16f2b3] text-2xl sm:text-3xl font-extrabold tracking-tight hover:opacity-90 transition-opacity"
          >
            &lt;WALEED <span className="text-pink-500">KASHIF</span> /&gt;
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 hover:text-white p-2 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <HiXMark size={28} /> : <HiBars3 size={28} />}
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex md:items-center md:space-x-1 text-sm font-semibold">
          {navLinks.map((item, idx) => (
            <li key={idx}>
              <a
                className="block px-3.5 py-2 text-gray-300 hover:text-[#16f2b3] transition-colors duration-200"
                href={item.href}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="ml-3 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold bg-gradient-to-r from-violet-600 to-pink-600 text-white hover:opacity-90 transition-opacity"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="md:hidden py-4 border-t border-[#1f2444] bg-[#0d1224]">
          <ul className="flex flex-col space-y-2">
            {navLinks.map((item, idx) => (
              <li key={idx}>
                <a
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 text-sm text-gray-300 hover:text-[#16f2b3] hover:bg-[#161d3f] rounded-md transition-colors"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
