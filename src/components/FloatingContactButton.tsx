"use client";

import React, { useState, useEffect, useRef } from "react";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";

const BUTTON_COLOR = "#012A38";
const SHADOW_COLOR = "rgba(71, 105, 116, 0.5)";

interface FloatingContactButtonProps {
  startSectionId: string;
  endSectionId: string;
  // optional tuning offsets (in px)
  enterOffset?: number; // show earlier when viewportBottom > startTop - enterOffset
  exitOffset?: number;  // hide earlier when viewportTop > endTop + exitOffset
}

const FloatingContactButton: React.FC<FloatingContactButtonProps> = ({
  startSectionId,
  endSectionId,
  enterOffset = 0,
  exitOffset = 0,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const rafRef = useRef<number | null>(null);

  const checkVisibility = () => {
    const startEl = document.getElementById(startSectionId);
    const endEl = document.getElementById(endSectionId);

    if (!startEl || !endEl) {
      // If IDs missing, hide button and warn (helps debugging)
      setIsVisible(false);
      if (!startEl) console.warn(`[FloatingContactButton] start element not found: ${startSectionId}`);
      if (!endEl) console.warn(`[FloatingContactButton] end element not found: ${endSectionId}`);
      return;
    }

    // Document Y coordinates for element tops
    const startTop = startEl.getBoundingClientRect().top + window.scrollY;
    const endTop = endEl.getBoundingClientRect().top + window.scrollY;

    const viewportTop = window.scrollY;
    const viewportBottom = viewportTop + window.innerHeight;

    // Visible when viewport overlaps the interval [startTop - enterOffset, endTop + exitOffset)
    const visible =
      viewportBottom > (startTop - enterOffset) && // viewport enters after start
      viewportTop < (endTop + exitOffset);         // viewport is before end

    setIsVisible(visible);
  };

  useEffect(() => {
    const onScrollOrResize = () => {
      // throttle via rAF
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        checkVisibility();
        rafRef.current = null;
      });
    };

    // initial check
    checkVisibility();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
    // re-run if IDs change
  }, [startSectionId, endSectionId, enterOffset, exitOffset]);

  const handleContactClick = () => {
    console.log("Floating Contact us button clicked!");
    // contact logic
  };

  return (
    <button
      onClick={handleContactClick}
      className={`fixed bottom-8 right-8 z-50 px-6 py-4 rounded-full flex items-center space-x-3 text-white font-semibold text-lg transition-transform duration-300 ease-in-out shadow-xl hover:shadow-5xl cursor-pointer ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
      }`}
      style={{
        backgroundColor: BUTTON_COLOR,
        boxShadow: `0 10px 15px -3px ${SHADOW_COLOR}, 0 4px 6px -2px ${SHADOW_COLOR}`,
      }}
      aria-label="Contact us"
    >
      <IoChatbubbleEllipsesOutline className="w-6 h-6" />
      <span>Contact us</span>
    </button>
  );
};

export default FloatingContactButton;
