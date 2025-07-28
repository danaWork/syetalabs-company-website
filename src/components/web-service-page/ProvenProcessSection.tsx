export default function ProvenProcessSection() {
  return (
    <section className="bg-white py-20 px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our Proven Process
          </h2>
        </div>

        {/* Process Steps */}
        <div className="space-y-8">
          {/* Step 01 */}
          <div className="bg-gray-200 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Step 01</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Discovery & Planning</h4>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  We start with a comprehensive analysis of your business needs, goals, and challenges. 
                  Our team conducts thorough research to understand your target audience and market requirements, 
                  creating a detailed project roadmap and timeline.
                </p>
              </div>
            </div>
          </div>

          {/* Step 02 */}
          <div className="bg-gray-200 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Step 02</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Design & Development</h4>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  Our expert designers and developers work collaboratively to bring your vision to life. 
                  We create user-centric designs and implement robust, scalable solutions using the latest 
                  technologies and best practices in the industry.
                </p>
              </div>
            </div>
          </div>

          {/* Step 03 */}
          <div className="bg-gray-200 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Step 03</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Testing & Deployment</h4>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  Before launch, we conduct rigorous testing to ensure quality and performance. 
                  We handle the deployment process and provide ongoing support and maintenance 
                  to keep your solution running smoothly and efficiently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
