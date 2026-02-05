'use client';

import Image from 'next/image';
import Reveal from '@/components/Reveal';

const companies = [
  { name: 'Axi', logo: 'axi.png' },
  { name: 'Company', logo: 'download (6).png' },
  { name: 'Hunger', logo: 'hunger.png' },
  { name: 'Noolean', logo: 'noolean.png' },
  { name: 'Silver', logo: 'silver.png' },
];

export default function TrustedBySection() {
  return (
    <section
      id="trusted-by"
      className="py-20"
      style={{ backgroundColor: '#ffffffff' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="text-3xl md:text-4xl font-bold text-center mb-3"
          style={{
            background: 'linear-gradient(to right, #000000 20%, #05CC42 80%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Trusted By
        </h2>
        <p className="text-center text-gray-600 mb-14 max-w-2xl mx-auto">
          Leading companies that trust us with their digital transformation
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 justify-items-center items-center">
          {companies.map((company, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div
                className="flex items-center justify-center w-40 h-40 relative hover:scale-110 hover:-translate-y-2 transition duration-300"
              >
              <Image
                src={`/assets/other-companies/${company.logo}`}
                alt={company.name}
                width={160}
                height={160}
                className="object-contain grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
