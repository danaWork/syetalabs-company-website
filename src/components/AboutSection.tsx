import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-white py-16 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 text-center lg:text-left">
              WHO WE ARE?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut 
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco 
              laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
          
          {/* About Image */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/about_image_temp.jpg" 
              alt="About our company"
              width={450}
              height={320}
              className="object-cover rounded-lg"
              quality={90}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
