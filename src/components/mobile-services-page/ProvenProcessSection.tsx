export default function ProvenProcessSection() {
  return (
    <section className="bg-white py-20 px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our Mobile Development Process
          </h2>
        </div>

        {/* Process Steps */}
        <div className="space-y-8">
          {/* Step 01 */}
          <div className="bg-gray-200 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Step 01</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Strategy & Planning</h4>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  We begin by understanding your mobile app requirements, target platforms (iOS/Android), 
                  and user expectations. Our team analyzes market trends and competitor apps to create 
                  a comprehensive mobile strategy tailored to your business goals.
                </p>
              </div>
            </div>
          </div>

          {/* Step 02 */}
          <div className="bg-gray-200 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Step 02</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">UI/UX Design & Development</h4>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  Our mobile design experts create intuitive, engaging user interfaces optimized for 
                  mobile devices. We develop native or cross-platform apps using cutting-edge frameworks 
                  like React Native, Flutter, or native iOS/Android development.
                </p>
              </div>
            </div>
          </div>

          {/* Step 03 */}
          <div className="bg-gray-200 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Step 03</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Testing & App Store Launch</h4>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  We perform comprehensive testing across multiple devices and OS versions to ensure 
                  optimal performance. Our team handles the app store submission process and provides 
                  post-launch support, updates, and maintenance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
