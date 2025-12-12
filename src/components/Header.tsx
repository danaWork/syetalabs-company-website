import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Social Icons Left */}
        <div className="flex items-center gap-4">
          <a href="#" className="text-gray-600 hover:text-gray-900 transition" aria-label="LinkedIn">
            <Image
              src="/assets/linkedin_header.svg"
              alt="LinkedIn"
              width={20}
              height={20}
            />
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 transition" aria-label="Twitter">
            <Image
              src="/assets/twitter_header.svg"
              alt="Twitter"
              width={20}
              height={20}
            />
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 transition" aria-label="GitHub">
            <Image
              src="/assets/github_header.svg"
              alt="GitHub"
              width={20}
              height={20}
            />
          </a>
        </div>

        {/* Center Navigation */}
        <ul className="hidden md:flex items-center gap-8 text-sm text-gray-600 ml-auto mr-8">
          <li><a href="#goals" className="hover:text-gray-900 transition">Privacy Policy</a></li>
          <li><a href="#services" className="hover:text-gray-900 transition">Terms & conditions</a></li>
          <li><a href="#how-we-work" className="hover:text-gray-900 transition">Contact</a></li>
        </ul>

        {/* Get Started Button Right */}
        <button className="text-white px-6 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition" style={{ backgroundColor: '#244853' }}>
          Get Started
        </button>
      </nav>
    </header>
  );
}
