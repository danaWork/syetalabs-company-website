'use client';

import Image from 'next/image';
import Reveal from '@/components/Reveal';

const reasons = [
  {
    title: 'Rapid Development',
    description: 'Fast-track your project with our agile development methodology and proven frameworks.',
    icon: '/assets/rapid_development.svg',
  },
  {
    title: 'Enterprise Security',
    description: 'Bank-grade security protocols to protect your data and ensure compliance.',
    icon: '/assets/enterprise_security.svg',
  },
  {
    title: 'Scalable Solutions',
    description: 'Built to grow with your business, from startup to enterprise scale.',
    icon: '/assets/ScalableSolutions.svg',
  },
];

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="py-20"
      style={{ backgroundColor: '#F5FFFA' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{
          background: 'linear-gradient(to right, #000000 20%, #05CC42 80%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Why Choose Seyta Labs?
        </h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          We deliver innovative solutions that transform your business with cutting-edge technology and expert craftsmanship.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div
                className="bg-white rounded-2xl p-8 transition duration-300"
                style={{
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  transition: 'all 300ms ease-in-out',
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)'}
              >
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-xl mb-6"
                  style={{ backgroundColor: '#08D66A' }}
                >
                  <Image
                    src={reason.icon}
                    alt={reason.title}
                    width={28}
                    height={28}
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
