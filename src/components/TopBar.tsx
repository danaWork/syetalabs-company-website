"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleGetStarted = () => {
    console.log("Get Started Clicked!");
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & conditions" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="w-full bg-white shadow-sm border-b border-[#C3F1D9]">
      <nav className="flex items-center justify-between p-4 mx-auto max-w-7xl lg:max-w-[1600px] relative">
        {/* --- Left Section: Social Icons Only --- */}
        <div className="flex items-center space-x-5 text-gray-500">
          <a
            href="#"
            aria-label="LinkedIn"
            className="hover:text-[#0F172A] transition duration-150"
          >
            <FaLinkedin className="w-6 h-6" />
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="hover:text-[#0F172A] transition duration-150"
          >
            <FaTwitter className="w-6 h-6" />
          </a>
          <a
            href="#"
            aria-label="GitHub"
            className="hover:text-[#0F172A] transition duration-150"
          >
            <FaGithub className="w-6 h-6" />
          </a>
        </div>

        {/* --- Right Section: Links and Button --- */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          {/* Navigation Links - Hidden on small screens */}
          <div className="hidden md:flex items-center space-x-6 text-[16px] font-medium text-[#374151]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[#0F172A] transition duration-150"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="px-4 py-2 text-[16px] font-medium text-white bg-[#012A38D4] rounded-[12px] hover:bg-[#012A38] focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition duration-150"
            onClick={handleGetStarted}
          >
            Get Started
          </button>
          <button
            onClick={toggleMenu}
            className="md:hidden text-[#0F172A] p-1 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <HiOutlineX className="w-7 h-7" />
            ) : (
              <HiOutlineMenu className="w-7 h-7" />
            )}
          </button>
        </div>
        {isOpen && (
          <div className="absolute top-full right-0 w-full md:hidden bg-white shadow-xl border-t border-[#C3F1D9] z-40">
            <div className="flex flex-col p-4 space-y-3 text-[16px] font-medium text-[#374151]">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-2 hover:text-[#0F172A] transition duration-150 border-b last:border-b-0 border-gray-100"
                  onClick={handleLinkClick}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
