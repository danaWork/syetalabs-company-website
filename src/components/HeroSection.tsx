import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-gray-100 py-16 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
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
          
          {/* Right Content - Hero Image */}
          <div className="relative h-80 rounded-lg overflow-hidden">
            <Image
              src="/hero_image_placeholder.jpeg" 
              alt="Tech solutions illustration"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
