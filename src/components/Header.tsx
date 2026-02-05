'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav 
      variants={{
        visible: { y: 0 },
        hidden: { y: "-150%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-4 left-0 right-0 z-50 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-lg" style={{ boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)' }}
    >
        {/* Brand */}
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Back to home" className="flex items-center">
            <Image
              src="/assets/LogoHeadder.png"
              alt="Syeta Labs"
              width={110}
              height={32}
              style={{ objectFit: 'contain' }}
              priority
            />
          </Link>
        </div>

        {/* Desktop Navigation - Centered */}
        <ul className="hidden md:flex items-center gap-8 text-base text-gray-600 absolute left-1/2 transform -translate-x-1/2">
          <li><Link href="https://blog.syetalabs.org/blog/wtf-is-an-ai-powered-blockchain-based-workers-cooperative-1/" className="hover:text-gray-900 transition font-medium">About Us</Link></li>
          <li><Link href="/#events" className="hover:text-gray-900 transition font-medium">Events</Link></li>
          <li><Link href="https://fund.syetalabs.org/" className="hover:text-gray-900 transition font-medium">Funding</Link></li>
          <li><Link href="https://blog.syetalabs.org/" className="hover:text-gray-900 transition font-medium">Blog</Link></li>
        </ul>

        {/* Social Links - Right Corner */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="https://www.upwork.com/agencies/syetalabs/" target="_blank" rel="noopener noreferrer" aria-label="Upwork">
            <Image
              src="/assets/upwork_headder.svg"
              alt="Upwork"
              width={24}
              height={24}
              className="hover:opacity-70 transition"
              style={{ filter: 'brightness(0) saturate(100%) invert(20%) sepia(12%) saturate(1157%) hue-rotate(179deg) brightness(97%) contrast(91%)' }}
            />
          </Link>
          <Link href="https://github.com/syetalabs" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Image
              src="/assets/github_header.svg"
              alt="GitHub"
              width={24}
              height={24}
              className="hover:opacity-70 transition"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden flex flex-col gap-1 items-center justify-center"
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 mx-4 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 md:hidden" style={{ boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)' }}>
            <ul className="flex flex-col gap-4 p-6 text-gray-600">
              <li><Link href="https://blog.syetalabs.org/blog/wtf-is-an-ai-powered-blockchain-based-workers-cooperative-1/" onClick={() => setIsMenuOpen(false)} className="hover:text-gray-900 transition font-medium">About Us</Link></li>
              <li><Link href="/#events" onClick={() => setIsMenuOpen(false)} className="hover:text-gray-900 transition font-medium">Events</Link></li>
              <li><Link href="https://fund.syetalabs.org/" onClick={() => setIsMenuOpen(false)} className="hover:text-gray-900 transition font-medium">Funding</Link></li>
              <li><Link href="https://blog.syetalabs.org/" onClick={() => setIsMenuOpen(false)} className="hover:text-gray-900 transition font-medium">Blog</Link></li>
            </ul>
          </div>
        )}
      </motion.nav>
    );
}
