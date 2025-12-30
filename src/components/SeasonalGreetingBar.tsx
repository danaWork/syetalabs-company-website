'use client';

import { useState } from 'react';

export default function SeasonalGreetingBar() {
  const [visible, setVisible] = useState(true);
  
  // Enable background image by setting this to your image path
  // Recommended resolution: 2400x150px or 1920x120px (wide and short for banner)
  const backgroundImage = '/assets/top-bar-greetings/newyear-2026.png'; // Example: '/assets/greeting-banner-bg.jpg'

  const dismiss = () => {
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div 
      className="sticky top-0 z-40 relative overflow-hidden"
      style={backgroundImage ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '60px'
      } : {}}
    >
      <button
        onClick={dismiss}
        className="absolute top-2 right-2 inline-flex items-center justify-center rounded-md px-2 py-1 text-xs font-medium hover:opacity-60 transition bg-white/80 hover:bg-white/90 text-gray-800 z-10"
        aria-label="Dismiss greeting"
      >
        ✕
      </button>
    </div>
  );
}
