"use client";

import React from 'react';
import { FaRocket, FaShieldAlt, FaChartLine } from 'react-icons/fa';

const GREEN_GRADIENT_START = '#01FF7B';
const GREEN_GRADIENT_END = '#05CC42';

const advantages = [
  {
    icon: FaRocket,
    title: "Rapid Development",
    description: "Fast-track your project with our agile development methodology and proven frameworks.",
  },
  {
    icon: FaShieldAlt,
    title: "Enterprise Security",
    description: "Bank-grade security protocols to protect your data and ensure compliance.",
  },
  {
    icon: FaChartLine,
    title: "Scalable Solutions",
    description: "Built to grow with your business, from startup to enterprise scale.",
  },
];

interface AdvantageCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const AdvantageCard: React.FC<AdvantageCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md border border-[#E5E7EB] h-full">
      
      <div 
        className="w-15 h-15 rounded-xl flex items-center justify-center mb-4 text-white"
        style={{
          backgroundImage: `linear-gradient(to right, ${GREEN_GRADIENT_START}, ${GREEN_GRADIENT_END})`,
        }}
      >
        <Icon className="w-8 h-8" />
      </div>

      <h3 className="text-2xl font-bold text-[#012A38] mb-2">
        {title}
      </h3>

      <p className="text-[16px] text-[#4B5563]">
        {description}
      </p>
    </div>
  );
};

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us-section" className="w-full py-20 md:py-32 bg-white">
      
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-xl 2xl:max-w-[1600px]">
        
        <div className="w-full text-center mb-16">
          <h2 className="text-4xl font-bold text-[#012A38]">
            Why Choose Syeta Labs?
          </h2>
          <p className="text-[#4B5563] font-normal text-[20px] mt-4">
            We deliver innovative solutions that transform your business with cutting-edge technology and expert craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <AdvantageCard 
              key={index} 
              icon={advantage.icon} 
              title={advantage.title} 
              description={advantage.description} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;