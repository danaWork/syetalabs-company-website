import React from 'react';

const JourneySection = () => {
  const journeyMilestones = [
    {
      year: "2019",
      title: "Create an idea",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    },
    {
      year: "2020",
      title: "Create an idea",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    },
    {
      year: "2021",
      title: "Create an idea",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    }
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Our Journey So Far</h2>
        
        <div className="relative">
          {/* Vertical dashed line */}
          <div className="absolute left-[35px] top-0 bottom-0 w-0.5 border-l-2 border-dashed border-green-500"></div>
          
          <div className="space-y-12">
            {journeyMilestones.map((milestone, index) => (
              <div key={index} className="relative flex items-start">
                {/* Year badge */}
                <div className="bg-green-500 text-white px-4 py-2.5 rounded-md font-bold text-base z-10 min-w-[70px] text-center">
                  {milestone.year}
                </div>
                
                {/* Connecting dot */}
                {/* <div className="absolute left-[35px] top-3 w-3 h-3 bg-green-500 rounded-full transform -translate-x-1/2 z-10"></div> */}
                
                {/* Content */}
                <div className="ml-10 flex-1 max-w-lg">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
