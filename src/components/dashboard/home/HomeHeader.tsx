'use client';

import Image from 'next/image';
import Link from 'next/link';

const HomeHeader = () => {
  return (
    <section className="relative bg-[#D9D9D9] w-full py-16 overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-10 relative z-10">
        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#373F41] leading-tight">
            <span className="text-[#00993E]">S</span>implifying{' '}
            <span className="text-[#00993E]">Y</span>our{' '}
            <span className="text-[#00993E]">E</span>veryday{' '}
            <span className="text-[#00993E]">T</span>ech{' '}
            <span className="text-[#00993E]">A</span>dventures
          </h1>
          <p className="mt-4 text-[#737B7D]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block bg-[#00993E] hover:bg-green-700 text-white px-6 py-2 rounded-md text-sm font-medium"
          >
            Contact us
          </Link>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-[350px] md:h-[400px]">
          <Image
            src="/hero-image.png"
            alt="Tech Illustration"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeHeader;
