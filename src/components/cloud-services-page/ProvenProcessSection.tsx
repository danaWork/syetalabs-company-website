export default function ProvenProcessSection() {
  return (
    <section className="bg-white py-20 px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Cloud Migration & Deployment Process
          </h2>
        </div>

        {/* Process Steps */}
        <div className="space-y-8">
          {/* Step 01 */}
          <div className="bg-gray-200 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Step 01</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Assessment & Cloud Strategy</h4>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  We evaluate your current infrastructure, identify cloud readiness, and develop a 
                  comprehensive migration strategy. Our team analyzes workloads, security requirements, 
                  and cost optimization opportunities across AWS, Azure, and Google Cloud platforms.
                </p>
              </div>
            </div>
          </div>

          {/* Step 02 */}
          <div className="bg-gray-200 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Step 02</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Architecture Design & Implementation</h4>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  Our cloud architects design scalable, secure, and cost-effective cloud solutions. 
                  We implement infrastructure as code, set up CI/CD pipelines, and configure 
                  auto-scaling, load balancing, and disaster recovery systems.
                </p>
              </div>
            </div>
          </div>

          {/* Step 03 */}
          <div className="bg-gray-200 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Step 03</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Migration & Optimization</h4>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  We execute seamless migration with minimal downtime, perform comprehensive testing, 
                  and optimize performance and costs. Our team provides 24/7 monitoring, automated 
                  backups, and ongoing cloud management and support services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
