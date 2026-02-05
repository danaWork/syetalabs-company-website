'use client';

import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';

export default function CTASection() {
  const router = useRouter();

  return (
    <section className="py-20" style={{ backgroundColor: '#36e459ff' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal width="100%">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of companies that trust Syeta Labs to deliver innovative technology solutions that drive growth.
          </p>
          <Button
            variant="cta"
            onClick={() => router.push('/contact')}
            style={{ 
              backgroundColor: 'white',
              color: '#05CC42',
              fontWeight: '600',
              padding: '12px 32px',
              fontSize: '16px',
              cursor: 'pointer',
            }}
          >
            Start with Syeta Labs
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
