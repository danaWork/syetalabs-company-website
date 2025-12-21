'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Button from '@/components/Button';

export default function HeroSection() {
  const phrases = [
    'AI POWERED',
    'BLOCK CHAIN BASED',
    'WORKERS COOPERATIVE'
  ];
  
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        setIsTransitioning(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);
  return (
    <section className="py-20" style={{ backgroundColor: '#f2fff9ff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-12 items-center">
          {/* Right Image - Appears first on mobile */}
          <div className="flex justify-center md:col-span-1 md:order-last">
            <div className="drop-shadow-2xl" style={{ 
              filter: 'drop-shadow(0 30px 60px rgba(0, 0, 0, 0.35))'
            }}>
              <Image
                src="/assets/company_logo-hero_section.png"
                alt="Seyta Labs Hero"
                width={500}
                height={500}
                priority
              />
            </div>
          </div>

          {/* Left Content */}
          <div className="md:order-first">
            <div className="mb-12 overflow-hidden" style={{ height: '80px' }}>
              <h1 
                className="text-4xl md:text-5xl font-bold" 
                style={{
                  transform: isTransitioning ? 'translateY(-20px)' : 'translateY(0)',
                  opacity: isTransitioning ? 0 : 1,
                  transition: 'all 0.5s ease-in-out',
                  background: 'linear-gradient(to right, #000000 20%, #05CC42 80%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {phrases[currentPhraseIndex]}
              </h1>
            </div>

            {/* <p className="text-gray-600 mb-8 text-lg">
              Transform your business with cutting-edge blockchain technology and AI-powered solutions.
            </p> */}

            <div className="flex gap-4">
              <Button variant="primary" href="/contact" style={{ borderRadius: '12px' }}>Start Your Project</Button>
              <Button variant="secondary" href="https://www.canva.com/design/DAG7AR0ruu0/0hMZOBHPeUByv4rdrOWnxw/view?utm_content=DAG7AR0ruu0&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hc8aa6f09ad" 
                      target="_blank" rel="noopener noreferrer">Learn More</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
