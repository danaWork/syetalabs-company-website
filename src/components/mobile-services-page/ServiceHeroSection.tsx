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
            {/* Mobile Icon */}
            <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zM8 5a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1zm1 10a1 1 0 100 2h2a1 1 0 100-2H9z" clipRule="evenodd" />
              </svg>
            </div>
            
            {/* Title */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight text-center">
              Mobile{" "}
              <span className="text-green-600">Services</span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
