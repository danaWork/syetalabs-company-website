import Button from '@/components/Button';

export default function CTASection() {
  return (
    <section className="bg-green-500 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-white text-lg mb-8 opacity-90">
          Join hundreds of companies that trust Seyta Labs to deliver innovative technology solutions for their growth.
        </p>
        <Button variant="cta">Start Your Digital Journey</Button>
      </div>
    </section>
  );
}
