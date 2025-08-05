import Image from "next/image";

export default function ServiceHeroSection() {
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
        <div className="flex justify-center items-center min-h-[200px]">
          <div className="flex items-center space-x-4">
            {/* Cloud Icon */}
            <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z" />
              </svg>
            </div>
            
            {/* Title */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight text-center">
              Cloud{" "}
              <span className="text-green-600">Services</span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
