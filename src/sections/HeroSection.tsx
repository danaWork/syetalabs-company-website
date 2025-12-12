import Image from 'next/image';
import Button from '@/components/Button';

export default function HeroSection() {
  return (
    <section className="py-20" style={{ backgroundColor: '#F5FFFA' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-12 items-center">
          {/* Right Image - Appears first on mobile */}
          <div className="flex justify-center md:col-span-1 md:order-last">
            <div className="drop-shadow-2xl animate-float" style={{ 
              filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.25))'
            }}>
              <Image
                src="/assets/company_logo-hero_section.png"
                alt="Seyta Labs Hero"
                width={400}
                height={400}
                priority
              />
            </div>
          </div>

          {/* Left Content */}
          <div className="md:order-first">
            <h1 className="text-4xl md:text-5xl font-bold mb-12" 
                          style={{ 
                            background: 'linear-gradient(to right, #000000 20%, #05CC42 80%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                          }}>
              AI POWERED BLOCK CHAIN BASED WORKERS COOPERATIVE
            </h1>

            {/* <p className="text-gray-600 mb-8 text-lg">
              Transform your business with cutting-edge blockchain technology and AI-powered solutions.
            </p> */}

            <div className="flex gap-4">
              <Button variant="primary" style={{ borderRadius: '12px' }}>Start Your Project</Button>
              <Button variant="secondary">Learn More</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
