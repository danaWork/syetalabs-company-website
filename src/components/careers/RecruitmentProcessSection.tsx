export default function RecruitmentProcessSection() {
  const steps = [
    {
      id: 1,
      title: "Find a role that suits you",
      description: "Browse our open positions and find the perfect role that matches your skills and career goals."
    },
    {
      id: 2,
      title: "Send your application",
      description: "Submit your resume and cover letter through our simple application process."
    },
    {
      id: 3,
      title: "Receive your interview invite",
      description: "Our HR team will review your application and schedule an interview if you're a good fit."
    },
    {
      id: 4,
      title: "Choose an interview slot",
      description: "Pick a convenient time slot for your interview from our available options."
    },
    {
      id: 5,
      title: "Participate Interview",
      description: "Join us for an engaging conversation about your experience and our opportunities."
    },
    {
      id: 6,
      title: "Meet the your teammates",
      description: "Get to know your potential colleagues and learn more about the team dynamics."
    },
    {
      id: 7,
      title: "Interview with our CEO",
      description: "Have a final conversation with our leadership team about your vision and goals."
    },
    {
      id: 8,
      title: "Start a new journey",
      description: "Welcome to the team! Begin your exciting career journey with Syeta Labs."
    }
  ];

  return (
    <section className="bg-gray-100 py-16 px-8 lg:px-16 relative overflow-hidden">

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30 transform rotate-[-1deg] scale-110">
        <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Our Recruitment Process
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Getting us couldn't be easier! Check out our application process down below. If you have any issues or need help, you can talk to us anytime and we'll be more than happy to support you.
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-start space-x-4 relative">
              {/* Step number */}
              <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold z-10">
                {step.id}
              </div>

              {/* Step content */}
              <div className="flex-1 bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connecting line */}
              {/* {index < steps.length - 1 && (
                <div className="absolute left-5 top-12 w-0.5 h-6 bg-green-300 z-0"></div>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
