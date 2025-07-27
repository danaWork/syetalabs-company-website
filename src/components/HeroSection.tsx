import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative bg-gray-100 py-16 px-8 lg:px-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_section.png"
          alt="Hero background"
          fill
          className="object-cover"
          priority
          quality={90}
        />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
              Simplifying Your Everyday{" "}
              <span className="text-green-600">Tech Adventures</span>
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et 
              dolore magna aliqua.
            </p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
              Contact us
            </button>
          </div>

          {/* Hero Image */}
          <div className="relative h-80 rounded-lg overflow-hidden flex items-center justify-center">
            <Image
              src="/company-logo.png" 
              alt="Tech solutions illustration"
              width={400}
              height={400}
              className="object-contain w-auto h-auto max-w-full max-h-full"
              priority
              quality={90}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
