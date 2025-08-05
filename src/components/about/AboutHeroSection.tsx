import Image from "next/image";

export default function AboutHeroSection() {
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
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight text-center">
            About{" "}
            <span className="text-green-600">Seyta Labs</span>
          </h1>
        </div>
      </div>
    </section>
  );
}
