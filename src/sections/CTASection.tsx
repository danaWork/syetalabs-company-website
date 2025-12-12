import Button from '@/components/Button';

export default function CTASection() {
  return (
    <section className="py-20" style={{ backgroundColor: '#05CC42' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
          Join hundreds of companies that trust Syeta Labs to deliver innovative technology solutions that drive growth.
        </p>
        <Button variant="cta" style={{ 
          backgroundColor: 'white',
          color: '#05CC42',
          fontWeight: '600',
          padding: '12px 32px',
          fontSize: '16px'
        }}>
          Start with Syeta Labs
        </Button>
      </div>
    </section>
  );
}
