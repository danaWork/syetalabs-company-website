'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { FaChevronDown } from 'react-icons/fa';
import CompanyLogo from '../../../public/company-logo.png';
import Image from 'next/image';

const Topbar = () => {
  const pathname = usePathname();
  const [showServices, setShowServices] = useState(false);

  const isActive = (path: string) =>
    pathname === path ? 'text-[#00993E] font-medium' : 'hover:text-[#00993E]';

  return (
    <header className="bg-[#00252D] text-white w-full shadow-sm">
      <div className="container mx-auto px-2 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center justify-center">
          <Image src={CompanyLogo} alt="Syeta Labs Logo" className="h-20 w-auto" />
        </div>

        <div className="flex items-center justify-center space-x-25">
          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-20">
            <Link href="/" className={isActive('/')}>Home</Link>
            <Link href="/about" className={isActive('/about')}>About</Link>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowServices(prev => !prev)}
                className={`flex items-center gap-1 focus:outline-none ${pathname.includes('-service-page') ? 'text-[#00993E]' : 'hover:text-[#00993E]'}`}
                aria-haspopup="true"
                aria-expanded={showServices}
              >
                Services <FaChevronDown className="w-3 h-3" />
              </button>

              {showServices && (
                <div
                  className="absolute top-full left-0 mt-2 w-44 bg-[#00252D] text-white shadow-lg rounded-md z-50"
                  onMouseLeave={() => setShowServices(false)}
                >
                  <Link href="/web-service-page" className="block px-4 py-2 hover:bg-gray-100 hover:text-[#00993E]">Web</Link>
                  <Link href="/mobile-service-page" className="block px-4 py-2 hover:bg-gray-100 hover:text-[#00993E]">Mobile</Link>
                  <Link href="/cloud-service-page" className="block px-4 py-2 hover:bg-gray-100 hover:text-[#00993E]">Cloud</Link>
                </div>
              )}
            </div>


            <Link href="/careers" className={isActive('/careers')}>Careers</Link>
          </nav>

          {/* CTA Button */}
          <div>
            <Link
              href="/contact"
              className="bg-[#00993E] hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
