'use client'

import React from 'react'

const Newsletter = () => {
  return (
    <div className="bg-[#00252D] flex justify-center py-12 px-4">
      <div className="bg-[#00993E] bg-opacity-20 backdrop-blur-md rounded-xl px-8 py-8 w-full max-w-4xl flex flex-col lg:flex-row items-center gap-4">
        <h2 className="text-white text-lg lg:text-xl font-medium flex-1">
          Subscribe Newsletters
        </h2>

        {/* Input group with embedded button */}
        <div className="w-full lg:w-auto relative">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full lg:w-100 px-4 py-4 pr-32 rounded-md bg-white text-black focus:outline-none"
          />
          <button
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-[#00993E] text-white px-4 py-2 rounded-md border border-white hover:bg-green-700 transition text-sm"
          >
            Subscribe Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default Newsletter
