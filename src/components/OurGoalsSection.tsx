// components/OurGoalsSection.tsx
"use client";
import React from "react";
import GoalCard from "./GoalCard";

const OurGoalsSection: React.FC = () => {
  const goalsData = [
    {
      title: "Build a Thriving Freelancing Ecosystem",
      description:
        "Cultivate a global network of top-tier tech professionals. Foster a supportive community for freelance and entrepreneurs.",
    },
    {
      title: "Expand the Digital Nomad Culture",
      description:
        "Make a remote work and freelancing accessible across all income levels. Establish a strong freelancing culture in Sri Lanka and beyond.",
    },
    {
      title: "Grow Syeta Labs as a Sustainable Workers Cooperative",
      description:
        "Implement a transparent governance model with shared ownership. Ensure fair compensation, equitable revenue distribution, and long-term sustainability.",
    },
    {
      title: "Drive Innovation in Digital Product Engineering",
      description:
        "Develop AI, blockchain, and cloud-driven solutions. Strengthen expertise in mobile and web technologies.",
    },
    {
      title: "Scale Co-Working & Crowdfunding Ecosystems",
      description:
        "Expand co-working spaces across Sri Lanka and internationally. Build a trusted crowdfunding platform to empower startups and innovators.",
    },
  ];

  return (
    <section id="our-goals-section" className="w-full py-16 bg-white">
      <div className="w-full text-center mb-16">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#012A38] to-[#05CC42]">
          Our Goals
        </h2>
      </div>
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-xl 2xl:max-w-[1600px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 items-stretch">
          {goalsData.slice(0, 3).map((goal, index) => (
            <GoalCard
              key={index}
              title={goal.title}
              description={goal.description}
            />
          ))}
        </div>
        <div className="w-full flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full lg:w-2/3 items-stretch">
            {goalsData.slice(3, 5).map((goal, index) => (
              <GoalCard
                key={index + 3}
                title={goal.title}
                description={goal.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurGoalsSection;
