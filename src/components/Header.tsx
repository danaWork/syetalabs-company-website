import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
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

        {/* Center Navigation */}
        <ul className="hidden md:flex items-center gap-8 text-base text-gray-600 ml-auto mr-8">
          <li><Link href="/#events" className="hover:text-gray-900 transition font-medium">Events</Link></li>
          {/* <li><a href="#" className="hover:text-gray-900 transition">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-gray-900 transition">Terms & conditions</a></li> */}
          
          {/* <li><a href="#" className="hover:text-gray-900 transition">Contact</a></li> */}
        </ul>

        {/* Get Started Button Right */}
        <Link
          href="/contact"
          className="text-white px-6 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition inline-block"
          style={{ backgroundColor: '#244853' }}
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}
