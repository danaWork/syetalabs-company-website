"use client";

import React from "react";
import ServiceCard from "./ServiceCard";

const OurServicesSection: React.FC = () => {
  const GRADIENT_START = "#E6FFF21C";
  const GRADIENT_END = "#01994A1C";

  const allServicesData = [
    {
      title: "Web App Development",
      description:
        "Build scalable, modern web applications with cutting-edge technologies.",
      imageSrc: "/assets/web-app-development.png",
    },
    {
      title: "Mobile App Development",
      description:
        "Create powerful iOS and Android apps tailored to your needs.",
      imageSrc: "/assets/mobile-app-development.png",
    },
    {
      title: "UI/UX Design",
      description: "Craft beautiful, intuitive interfaces that delight users.",
      imageSrc: "/assets/uiux-design.png",
    },
    {
      title: "AI/ML Solutions",
      description:
        "Leverage artificial intelligence to transform your business.",
      imageSrc: "/assets/ai-ml-solutions.png",
    },
    {
      title: "Digital Solutions",
      description: "Achieve digital transformation for your organization.",
      imageSrc: "/assets/digital-solutions.png",
    },
    {
      title: "Tech Consulting",
      description: "Expert advice on technology strategy and implementation.",
      imageSrc: "/assets/tech-consulting.png",
    },
  ];

  const allSpecializedData = [
    {
      title: "Remote Teams",
      description:
        "Build dedicated teams working seamlessly across time zones.",
      imageSrc: "/assets/remote-teams.png",
    },
    {
      title: "Technology Consulting",
      description: "Strategic advice on technology adoption and optimization.",
      imageSrc: "/assets/technology-consulting.png",
    },
    {
      title: "End-to-End Digital Product Development",
      description: "Complete product development from concept to launch.",
      imageSrc: "/assets/end-to-end-product-devlopment.png",
    },
    {
      title: "Freelancing Services",
      description: "Flexible, skilled professionals for your project needs.",
      imageSrc: "/assets/freelancing-services.png",
    },
  ];

  return (
    <section
      className="w-full py-20 md:py-32"
      style={{
        backgroundImage: `linear-gradient(to bottom, ${GRADIENT_START}, ${GRADIENT_END})`,
      }}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-xl 2xl:max-w-[1600px]">
        <div className="w-full text-center mb-12">
          <h2
            className="text-4xl font-bold text-[#012A38] "
          >
            Our Services
          </h2>
          <p className="text-[#4B5563] font-normal text-[20px] mt-4">
            Comprehensive digital solutions designed to accelerate your business
            growth and transform your ideas into reality.
          </p>
        </div>

        <div className="mb-16">
          <div className="inline-block px-5 py-2 mb-6 rounded-[30px] bg-[#012A38] text-white text-[15px] font-bold border border-[#05CC42]">
            Our Primary Offerings
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allServicesData.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                imageSrc={service.imageSrc}
                isPrimary={true}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="inline-block px-5 py-2 mb-6 rounded-[30px] bg-[#012A38] text-white text-[15px] font-bold border border-[#05CC42]">
            Specialized Services
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {allSpecializedData.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                imageSrc={service.imageSrc}
                isPrimary={false}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurServicesSection;
