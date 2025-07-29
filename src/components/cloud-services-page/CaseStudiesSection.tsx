export default function CaseStudiesSection() {
  return (
    <section className="bg-white py-20 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Cloud Solutions Case Studies
          </h2>
        </div>

       {/* Case Studies Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Project 1 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
            {/* Placeholder Image */}
            <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center mb-6 overflow-hidden">
              <img
                src="/about_Image_temp.jpg"
                alt="Case Study 1"
                width={400}
                height={160}
                className="object-cover w-full h-full"
              />
            </div>
            
            <div className="mb-4">
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wide">Project 1</span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-3">E-commerce Platform</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              A comprehensive e-commerce solution built with modern web technologies, featuring advanced inventory management 
              and payment integration.
            </p>
          </div>

          {/* Project 2 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
            {/* Placeholder Image */}
            <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center mb-6 overflow-hidden">
              <img
                src="/about_Image_temp.jpg"
                alt="Case Study 2"
                width={400}
                height={160}
                className="object-cover w-full h-full"
              />
            </div>
            
            <div className="mb-4">
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wide">Project 2</span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-3">AI-Powered Analytics</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Machine learning platform that provides predictive analytics and business intelligence insights 
              for data-driven decision making.
            </p>
          </div>

          {/* Project 3 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
            {/* Placeholder Image */}
            <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center mb-6 overflow-hidden">
              <img
                src="/about_Image_temp.jpg"
                alt="Case Study 3"
                width={400}
                height={160}
                className="object-cover w-full h-full"
              />
            </div>
            
            <div className="mb-4">
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wide">Project 3</span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Mobile Health App</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Cross-platform mobile application for healthcare providers with patient management 
              and secure messaging capabilities.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
