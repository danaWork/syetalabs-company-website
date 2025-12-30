const steps = [
  { number: 1, title: 'Discovery', description: 'Understanding your needs and goals' },
  { number: 2, title: 'Strategy', description: 'Crafting the perfect solution plan' },
  { number: 3, title: 'Development', description: 'Building with cutting-edge technology' },
  { number: 4, title: 'Testing', description: 'Rigorous quality assurance' },
  { number: 5, title: 'Launch', description: 'Deployment and ongoing support' },
];

export default function HowWeWorkSection() {
  return (
  <section
    id="how-we-work"
    className="py-20"
    style={{ backgroundColor: '#ffffffff' }}
  >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-3" style={{
      background: 'linear-gradient(to right, #000000 20%, #05CC42 80%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    }}>
      How We Work
    </h2>
    <p className="text-center text-gray-600 mb-14 max-w-2xl mx-auto">
      Our proven process delivers results every time
    </p>

    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 justify-items-center">
      {steps.map((step, index) => (
      <div key={index} className="flex flex-col items-center text-center">
        <div
        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold mb-3"
        style={{ backgroundColor: '#08D66A' }}
        >
        {step.number}
        </div>
        <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-2">
        {step.title}
        </h3>
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed max-w-[180px]">
        {step.description}
        </p>
      </div>
      ))}
    </div>
      </div>
    </section>
  );
}
