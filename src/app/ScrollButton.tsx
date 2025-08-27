"use client";
import React, { useEffect, useState } from "react";
import $ from "jquery";

const ScrollButton: React.FC = () => {
  const [isBottom, setIsBottom] = useState(false);

  // Detect scroll position
  useEffect(() => {
    const checkIfBottom = () => {
      const { scrollTop, clientHeight, scrollHeight } =
        document.documentElement;
      setIsBottom(scrollTop + clientHeight >= scrollHeight - 10);
    };

    window.addEventListener("scroll", checkIfBottom);
    checkIfBottom();
    return () => window.removeEventListener("scroll", checkIfBottom);
  }, []);

  // jQuery color adjustment for text + arrow (ignore our own background)
  useEffect(() => {
    const updateColors = () => {
      const scrollBtnText = $(".scroll-text");
      const scrollBtnArrow = $(".scroll-arrow");
      const btnOffset = scrollBtnText.offset();

      if (!btnOffset) return;

      // Point roughly where the button lives on the right side
      const x = window.innerWidth - 40;
      const y = btnOffset.top;

      // Try to get the first element beneath our floating widget
      let section: Element | null = document.elementFromPoint(x, y);

      // If we hit our own container/background, look for the next underlying element
      const stack = (document.elementsFromPoint?.(x, y) || []) as Element[];
      const container = document.querySelector(".scroll-button-container");
      if (section && container && container.contains(section)) {
        section = stack.find((el) => !container.contains(el)) || null;
      }

      if (section) {
        const bg = window.getComputedStyle(section).backgroundColor;
        const rgb = bg.match(/\d+/g);
        if (rgb) {
          const [r, g, b] = rgb.map(Number);
          const brightness = (r * 299 + g * 587 + b * 114) / 1000;

          if (brightness > 128) {
            scrollBtnText.css("color", "black"); // text
            scrollBtnArrow.css("stroke", "black"); // arrow
          } else {
            scrollBtnText.css("color", "white");
            scrollBtnArrow.css("stroke", "white");
          }
        }
      }
    };

    $(window).on("scroll", updateColors);
    updateColors(); // run once on load

    return () => {
      $(window).off("scroll", updateColors);
    };
  }, []);

  // Scroll action
  const handleScrollClick = () => {
    if (isBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <div
      className="scroll-button-container fixed right-4 top-[89%] transform -translate-y-1/2 z-50 md:top-[89%] sm:top-[80%]"
      style={{ pointerEvents: "none" }} // let clicks pass except on the actual button
    >
      {/* Curved background (light black) */}
      <div
        aria-hidden
        className="absolute -inset-1 rounded-2xl shadow-lg"
        style={{
          backgroundColor: "rgba(0,0,0,0.35)",
          backdropFilter: "blur(2px)",
        }}
      />

      {/* Foreground content (re-enable pointer events) */}
      <div
        className="relative flex flex-col items-center gap-2 px-1 py-2"
        style={{ pointerEvents: "auto" }}
      >
        {/* Text */}
        <span
          className="scroll-text text-sm"
          style={{
            writingMode: "vertical-lr",
            transform: "rotate(180deg)",
            letterSpacing: "0",
            lineHeight: "1",
            userSelect: "none",
            cursor: "default",
            color: "white", // default; auto-updated on scroll
          }}
        >
          {isBottom ? "Top" : "Scroll"}
        </span>

        {/* Button */}
        <button
          onClick={handleScrollClick}
          aria-label={isBottom ? "Scroll to top" : "Scroll to next section"}
          className="scroll-button"
          style={{
            background: "transparent",
            border: "none",
            padding: 0,
          }}
        >
          {/* SVG arrow */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 16 25"
            className="scroll-arrow w-6 h-16"
            stroke="white"
            strokeWidth={0.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={isBottom ? "M5 6l3-4 3 4" : "M5 18l3 4 3-4"} />
            <path
              d="M8 3v18"
              style={{
                strokeDasharray: "20",
                strokeDashoffset: isBottom ? "-20" : "20",
                animation: `lineGrow ${isBottom ? "reverse" : "normal"} 2s linear infinite`,
              }}
            />
          </svg>
        </button>
      </div>

      {/* Animation */}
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
          :global(.scroll-button-container) {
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
