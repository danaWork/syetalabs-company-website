'use client';

import Image from 'next/image';
import Button from '@/components/Button';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const heroPhrases = [
    'AI POWERED',
    'BLOCK CHAIN BASED',
    'WORKERS COOPERATIVE'
  ];
  return (
    <section className="py-32 md:py-40 min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/michael-dziedzic-nbW-kaz2BlE-unsplash.webp"
          alt="Background"
          fill
          priority
          className="object-cover"
          quality={75}
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#f2fff9ff]/50 via-[#f2fff9ff]/50 to-[#f2fff9ff]/30" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-12 items-center">
          {/* Right Image - Appears first on mobile */}
          <div className="flex justify-end md:col-span-1 md:order-last">
            <div className="drop-shadow-2xl" style={{ 
              filter: 'drop-shadow(0 30px 60px rgba(0, 0, 0, 0.35))'
            }}>
              <Image
                src="/assets/company_logo-hero_section.png"
                alt="Seyta Labs Hero"
                width={600}
                height={600}
                priority
              />
            </div>
          </div>

          {/* Left Content */}
          <div className="md:order-first">
            <div className="mb-12 space-y-2">
              {heroPhrases.map((phrase, index) => (
                <motion.h1 
                  key={phrase}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                  className="text-5xl md:text-6xl font-bold drop-shadow-md md:drop-shadow-lg"
                  style={{
                    background: 'linear-gradient(to right, #012a38 20%, #04d442ff 80%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {phrase}
                </motion.h1>
              ))}
            </div>

            {/* <p className="text-gray-600 mb-8 text-lg">
              Transform your business with cutting-edge blockchain technology and AI-powered solutions.
            </p> */}

            <motion.div 
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            >
              <Button variant="primary" href="/contact" style={{ borderRadius: '12px' }}>Start Your Project</Button>
              <Button variant="secondary" href="https://www.canva.com/design/DAG7AR0ruu0/0hMZOBHPeUByv4rdrOWnxw/view?utm_content=DAG7AR0ruu0&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hc8aa6f09ad" 
                      target="_blank" rel="noopener noreferrer">Pitch Deck</Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
