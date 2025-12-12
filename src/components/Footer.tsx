"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';

const FOOTER_BG = '#012A38'; 
const BRIGHT_GREEN = '#01FF7B';
const TEXT_COLOR = '#9CA3AF';

const footerLinks = {
  services: [
    { name: 'Web Development', href: '#' },
    { name: 'Mobile Apps', href: '#' },
    { name: 'Cloud Solutions', href: '#' },
    { name: 'AI Integration', href: '#' },
  ],
  company: [
    { name: 'About Us', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Contact', href: '#' },
  ],
  support: [
    { name: 'Documentation', href: '#' },
    { name: 'Help Center', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ],
};

const Footer: React.FC = () => {
  return (
    <footer className="w-full text-white py-16" style={{ backgroundColor: FOOTER_BG }}>
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-xl 2xl:max-w-[1600px]">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-12 border-b border-gray-700 pb-12">
          
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center mb-4">
              <Image 
                src="/assets/logo.png"
                alt="Syeta Labs Logo"
                width={40}
                height={40}
                className="mr-2 bg-white rounded-xl"
              />
              <span className="text-xl font-bold">Syeta Labs</span>
            </div>
            
            <p className="text-[16px] mb-6" style={{ color: TEXT_COLOR }}>
              Transforming ideas into cutting-edge technology solutions.
            </p>

            <div className="flex space-x-3 text-white">
              <a href="#" aria-label="LinkedIn" className="hover:text-white transition duration-150" style={{ color: BRIGHT_GREEN }}>
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-white transition duration-150" style={{ color: BRIGHT_GREEN }}>
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" aria-label="GitHub" className="hover:text-white transition duration-150" style={{ color: BRIGHT_GREEN }}>
                <FaGithub className="w-5 h-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h3 className="text-[16px] font-bold mb-4 capitalize">
                {key}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-[16px] text-[#9CA3AF] hover:text-white transition duration-150">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <p className="text-[16px]" style={{ color: TEXT_COLOR }}>
            © 2024 Syeta Labs. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

