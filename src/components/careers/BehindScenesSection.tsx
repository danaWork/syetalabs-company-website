import Image from "next/image";

export default function BehindScenesSection() {
  return (
    <section className="bg-gray-100 py-16 px-8 lg:px-16 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20 transform rotate-[2deg] scale-110">
        <Image
          src="/background-pattern-1.png"
          alt="Background pattern"
          fill
          className="object-cover"
          quality={75}
          priority={false}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-8">
            Take a peep at what goes on at 
            <span className="text-green-600"> Syeta Labs!</span>
          </h2>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {/* Top row - 3 images */}
          <div className="col-span-2 relative h-40 rounded-lg overflow-hidden">
            <Image
              src="/about_image_temp.jpg"
              alt="Team collaboration"
              fill
              className="object-cover"
              quality={90}
            />
          </div>
          <div className="relative h-40 rounded-lg overflow-hidden">
            <Image
              src="/about_image_temp.jpg"
              alt="Office workspace"
              fill
              className="object-cover"
              quality={90}
            />
          </div>
          <div className="relative h-40 rounded-lg overflow-hidden">
            <Image
              src="/about_image_temp.jpg"
              alt="Team meeting"
              fill
              className="object-cover"
              quality={90}
            />
          </div>
          <div className="col-span-2 relative h-40 rounded-lg overflow-hidden">
            <Image
              src="/about_image_temp.jpg"
              alt="Creative workspace"
              fill
              className="object-cover"
              quality={90}
            />
          </div>

          {/* Bottom row - 4 images */}
          <div className="relative h-32 rounded-lg overflow-hidden">
            <Image
              src="/about_image_temp.jpg"
              alt="Team building"
              fill
              className="object-cover"
              quality={90}
            />
          </div>
          <div className="relative h-32 rounded-lg overflow-hidden">
            <Image
              src="/about_image_temp.jpg"
              alt="Brainstorming session"
              fill
              className="object-cover"
              quality={90}
            />
          </div>
          <div className="relative h-32 rounded-lg overflow-hidden">
            <Image
              src="/about_image_temp.jpg"
              alt="Office culture"
              fill
              className="object-cover"
              quality={90}
            />
          </div>
          <div className="relative h-32 rounded-lg overflow-hidden">
            <Image
              src="/about_image_temp.jpg"
              alt="Team celebration"
              fill
              className="object-cover"
              quality={90}
            />
          </div>
          <div className="col-span-2 bg-green-600 rounded-lg flex items-center justify-center h-32">
            <button className="text-white font-semibold text-lg hover:text-gray-200 transition-colors duration-200">
              Explore more
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
