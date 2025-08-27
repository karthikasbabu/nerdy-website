"use client";
import React, { useEffect, useState } from "react";

const ScrollButton: React.FC = () => {
  const [isBottom, setIsBottom] = useState(false);

  const handleScroll = () => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    setIsBottom(scrollTop + clientHeight >= scrollHeight - 10);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollClick = () => {
    if (isBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed right-4 top-[89%] transform -translate-y-1/2 z-50 flex flex-col items-center md:top-[89%] sm:top-[80%]"
    >
      {/* Text with black outline */}
      <span
        className="scroll-text text-white text-sm mb-2"
        style={{
          writingMode: "vertical-lr",
          transform: "rotate(180deg)",
          letterSpacing: "0",
          lineHeight: "1",
          userSelect: "none",
          cursor: "default",
          textShadow:
            "-1px -1px 0 black, 1px -1px 0 black, -1px 1px 0 black, 1px 1px 0 black",
        }}
      >
        {isBottom ? "Top" : "Scroll"}
      </span>

      {/* Arrow only (no circle, no background) */}
      <button
        onClick={handleScrollClick}
        aria-label={isBottom ? "Scroll to top" : "Scroll to next section"}
        className="scroll-button"
        style={{
          background: "transparent", // no fill
          border: "none", // no circle border
          padding: 0,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 16 25"
          className="w-6 h-16"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Arrowhead with black outline behind */}
          <path
            d={isBottom ? "M5 6l3-4 3 4" : "M5 18l3 4 3-4"}
            stroke="black"
            strokeWidth={2}
          />
          <path
            d={isBottom ? "M5 6l3-4 3 4" : "M5 18l3 4 3-4"}
            stroke="white"
            strokeWidth={0.8}
          />

          {/* Line with black outline behind */}
          <path d="M8 3v18" stroke="black" strokeWidth={2} />
          <path
            d="M8 3v18"
            stroke="white"
            strokeWidth={0.8}
            style={{
              strokeDasharray: "20",
              strokeDashoffset: isBottom ? "-20" : "20",
              animation: `lineGrow ${isBottom ? "reverse" : "normal"} 2s linear infinite`,
            }}
          />
        </svg>
      </button>

      <style jsx>{`
        @keyframes lineGrow {
          0% {
            stroke-dashoffset: 20;
          }
          50% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -20;
          }
        }
        @media (max-width: 768px) {
          div {
            top: 83%;
          }
          svg {
            width: 32px;
            height: 40px;
          }
          .scroll-text {
            font-size: 10px;
          }
        }
      `}</style>
    </div>
  );
};

export default ScrollButton;
