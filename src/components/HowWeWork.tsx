"use client";

import React from 'react';

// Define the colors for consistency
const GREEN_GRADIENT_START = '#01FF7B';
const GREEN_GRADIENT_END = '#05CC42';

// Data for each step in the process
const processSteps = [
  { 
    number: 1, 
    title: "Discovery", 
    description: "Understanding your needs and goals",
  },
  { 
    number: 2, 
    title: "Strategy", 
    description: "Crafting the perfect solution plan",
  },
  { 
    number: 3, 
    title: "Development", 
    description: "Building with cutting-edge technology",
  },
  { 
    number: 4, 
    title: "Testing", 
    description: "Rigorous quality assurance",
  },
  { 
    number: 5, 
    title: "Launch", 
    description: "Deployment and ongoing support",
  },
];

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ number, title, description }) => {
  return (
    <div className="flex flex-col items-center text-center px-4">
      
      <div 
        className="w-16 h-16 rounded-full flex items-center justify-center mb-4 
                   text-white text-xl font-bold shadow-lg"
        style={{
          backgroundImage: `linear-gradient(to right, ${GREEN_GRADIENT_START}, ${GREEN_GRADIENT_END})`,
        }}
      >
        {number}
      </div>

      <h3 className="text-lg font-bold text-[#012A38] mb-1">
        {title}
      </h3>

      <p className="text-sm font-normal text-[#4B5563] max-w-[200px]">
        {description}
      </p>
    </div>
  );
};

const HowWeWork: React.FC = () => {
  return (
    <section className="w-full py-20 md:py-32 bg-white">
      
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-xl 2xl:max-w-[1600px]">
        
        <div className="w-full text-center mb-16">
          <h2 className="text-4xl font-bold text-[#012A38]">
            How We Work
          </h2>
          <p className="text-[#4B5563] font-normal text-[20px] mt-4">
            Our proven process delivers results every time
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center space-y-12 sm:space-y-0 sm:space-x-4 lg:space-x-12">
          
          {processSteps.map((step, index) => (
            <React.Fragment key={step.number}>
              <ProcessStep 
                number={step.number} 
                title={step.title} 
                description={step.description}
              />
              
              {index < processSteps.length - 1 && (
                <div className="hidden lg:flex flex-col justify-start pt-8">
                  <div className="w-full h-0.5 bg-gray-300 transform -translate-x-1/2"></div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;