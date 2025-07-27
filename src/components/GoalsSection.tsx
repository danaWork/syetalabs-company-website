import Image from "next/image";

export default function GoalsSection() {
  return (
    <section className="bg-gray-100 py-20 px-8 lg:px-16 relative overflow-hidden">
      {/* Full section background pattern */}
      <div className="absolute inset-0 opacity-30 z-0 transform rotate-[-3deg] scale-110">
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
        {/*Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our Goals
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We are committed to delivering exceptional tech solutions that drive your business forward and simplify your digital journey.
          </p>
        </div>

        {/* Goals Grid */}
        <div className="relative">
          {/* Connection Line*/}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent z-0"></div>

          {/* Layout Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-8 relative z-10">
            
            {/* Goal 1 */}
            <div className="text-center group">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Digital Solutions</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Custom development</li>
                <li>• System integration</li>
                <li>• Cloud migration</li>
              </ul>
            </div>

            {/* Goal 2 */}
            <div className="text-center group">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Client Success</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 24/7 support</li>
                <li>• Training programs</li>
                <li>• Success metrics</li>
              </ul>
            </div>

            {/* Goal 3 */}
            <div className="text-center group">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Innovation</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Cutting-edge tech</li>
                <li>• R&D investment</li>
                <li>• Future-ready solutions</li>
              </ul>
            </div>

            {/* Goal 4 */}
            <div className="text-center group">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Scalability</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Growth-ready systems</li>
                <li>• Performance optimization</li>
                <li>• Flexible architecture</li>
              </ul>
            </div>

            {/* Goal 5 */}
            <div className="text-center group">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Community Impact</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Social responsibility</li>
                <li>• Knowledge sharing</li>
                <li>• Tech for good</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
