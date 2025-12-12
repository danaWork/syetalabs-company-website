"use client";

import React from "react";
import Image from "next/image";

const HeroSection: React.FC = () => {
  const handleStartProject = () => console.log("Start Your Project");
  const handleLearnMore = () => console.log("Learn More");

  const DARK_COLOR = "#000000";
  const GRADIENT_END_COLOR = "#05CC42";

  return (
    <section id="hero-section" className="w-full py-20 bg-[#01FF7B0A]">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-xl 2xl:max-w-[1600px]">
        <div className="md:grid md:grid-cols-2 md:gap-20 items-center min-h-[500px] lg:min-h-[600px]">
          <div className="order-2 md:order-1 text-center md:text-left">
            <div className="mx-auto md:mx-0 md:max-w-xl">
              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold italic
                text-transparent bg-clip-text inline-block break-words hyphens-auto
                leading-tight lg:leading-[1.3] mb-10 pr-2`}
                style={{
                  backgroundImage: `linear-gradient(to right, ${DARK_COLOR}, ${GRADIENT_END_COLOR})`,
                }}
              >
                <span className="whitespace-normal lg:whitespace-nowrap">
                  AI POWERED BLOCK CHAIN BASED
                </span>
                <br className="hidden lg:block" />
                <span className="whitespace-normal lg:whitespace-nowrap">
                  WORKERS COOPERATIVE
                </span>
              </h1>

              <div className="flex justify-center md:justify-start space-x-4 mt-12 lg:mt-16">
                <button
                  onClick={handleStartProject}
                  className="px-6 py-4 text-[16px] font-semibold text-white bg-[#012A38DB]
                  hover:bg-[#012A38] border border-[#E5E7EB] rounded-xl transition duration-150 shadow-lg cursor-pointer"
                >
                  Start Your Project
                </button>

                <button
                  onClick={handleLearnMore}
                  className="px-6 py-3 text-[16px] font-semibold text-[#012A38]
                  border-2 border-[#012A38] hover:bg-[#F0F0F0] rounded-md transition duration-150 cursor-pointer"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 mt-10 md:mt-0 flex justify-center md:justify-end">
            <div className="w-full max-w-md lg:max-w-lg ">
              <Image
                src="/assets/logo.png"
                alt="Syeta Labs Logo and Graphic"
                width={600}
                height={600}
                className="object-contain w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
