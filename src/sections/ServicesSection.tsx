'use client';

import Image from 'next/image';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';

const services = [
  {
    title: 'Web App Development',
    description: 'Build robust and scalable web applications with cutting-edge technologies.',
    image: 'WebAppDevelop.png',
  },
  {
    title: 'Mobile App Development',
    description: 'Tailored to your needs. Optimize performance and user satisfaction.',
    image: 'MobileAppDevelop.png',
  },
  {
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive designs that captivate and engage your users.',
    image: 'UI-UX_.png',
  },
  {
    title: 'AI/ML Solutions',
    description: 'Leverage AI and machine learning to accelerate business growth.',
    image: 'Ai-ML_Solutions.png',
  },
  {
    title: 'Digital Solutions',
    description: 'Digital transformation to enhance efficiency and competitiveness.',
    image: 'Digital.png',
  },
  {
    title: 'Tech Consulting',
    description: 'Expert guidance to navigate your digital transformation journey.',
    image: 'Tech.png',
  },
  {
    title: 'Web3 Solutions',
    description: 'Build decentralized applications and blockchain-based solutions.',
    image: 'Web3Solutions.png',
  },
];

const additionalServices = [
  {
    title: 'Remote Teams',
    description: 'Build dedicated, remote working seamlessly across time zones.',
  },
  {
    title: 'Technology Consulting',
    description: 'Strategic guidance rooted in deep technology expertise.',
  },
  {
    title: 'End-to-End Digital Product Development',
    description: 'Complete product development from concept to launch.',
  },
  {
    title: 'Freelancing Services',
    description: 'Flexible on-demand resources for your project needs.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20" style={{ backgroundColor: '#f2fff9ff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{
          background: 'linear-gradient(to right, #000000 20%, #05CC42 80%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Our Services
        </h2>
        <Reveal width="100%">
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Comprehensive digital solutions designed to accelerate your business growth and transform your ideas into reality.
            </p>
        </Reveal>

        <div className="flex justify-start mb-12">
          <h3
            className="inline-block px-6 py-2 font-medium text-white rounded-full"
            style={{ backgroundColor: '#244853' }}
          >
            Our Primary Offerings
          </h3>
        </div>

        {/* Additional Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {additionalServices.map((service, index) => (
            <Reveal key={index} width="100%" delay={index * 0.1}>
                <div
                className="bg-[#84f29a] rounded-xl p-8 shadow-sm transition duration-300 text-center h-full"
                style={{
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                    transition: 'all 300ms ease-in-out',
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)'}
                >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {service.title}
                </h3>
                <p className="text-gray-600 text-sm">
                    {service.description}
                </p>
                </div>
            </Reveal>
          ))}
        </div>

        <div className="flex justify-start mb-12">
          <h3
            className="inline-block px-6 py-2 font-medium text-white rounded-full"
            style={{ backgroundColor: '#244853' }}
          >
            Specialized Services
          </h3>
        </div>

        {/* Main Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Reveal key={index} width="100%" delay={index * 0.1}>
                <div className="group overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition duration-300 hover:scale-105 hover:-translate-y-2 bg-white">
                <div className="relative h-48 overflow-hidden bg-gray-200">
                    <Image
                    src={`/assets/${service.image}`}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-300"
                    />
                </div>
                {/* <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                    {service.description}
                    </p>
                </div> */}
                </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
