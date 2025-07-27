import Image from "next/image";

export default function VisionMissionSection() {
  return (
    <section className="bg-gray-100 py-16 px-8 lg:px-16 relative overflow-hidden">
      {/* Full section background pattern */}
      <div className="absolute inset-0 opacity-30 transform rotate-[-3deg] scale-110">
        <Image
          src="/background-pattern-2.png"
          alt="Background pattern"
          fill
          className="object-cover"
          quality={75}
          priority={false}
        />
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Vision */}
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-green-600 rounded-full mx-auto flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque facilisis, enim nec dictum cursus, sapien erat dictum urna, ac pretium enim erat nec erat. Etiam euismod, velit in dictum dictum, enim erat dictum urna, ac pretium enim erat nec erat.
            </p>
          </div>

          {/* Mission */}
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-green-600 rounded-full mx-auto flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque facilisis, enim nec dictum cursus, sapien erat dictum urna, ac pretium enim erat nec erat. Etiam euismod, velit in dictum dictum, enim erat dictum urna, ac pretium enim erat nec erat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
