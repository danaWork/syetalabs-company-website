// components/CTABanner.tsx
"use client";

import React from 'react';

// Define the colors
const BRIGHT_GREEN_BG = '#05CC42'; // The solid background color

const CTABanner: React.FC = () => {
  
  const handleStartWithSyeta = () => {
    console.log('Start with Syeta Labs button clicked from CTA!');
    // Implement navigation to the sign-up/contact page
  };

  return (
    <section
      className="w-full py-20 md:py-32 text-center"
      style={{ backgroundColor: BRIGHT_GREEN_BG }}
    >
      
      {/* Inner Container: Constrained width, centered, and padded */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-xl 2xl:max-w-[1600px]">
        
        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Ready to Transform Your Business?
        </h2>

        {/* Subtext */}
        <p className="text-[20px] text-[#FFFFFFE6] font-normal max-w-3xl mx-auto mb-10">
          Join hundreds of companies that trust Syeta Labs to deliver innovative technology solutions that drive growth.
        </p>

        {/* Primary Button */}
        <button
          onClick={handleStartWithSyeta}
          // The button is white background with dark text
          className="px-8 py-4 text-lg font-bold rounded-xl bg-white 
                     hover:bg-gray-100 transition duration-150 shadow-xl cursor-pointer"
          style={{ color:  BRIGHT_GREEN_BG }}
        >
          Start with Syeta Labs
        </button>
        
      </div>
    </section>
  );
};

export default CTABanner;