"use client";
import React, { useEffect, useRef, useState } from "react";

const ScrollButton: React.FC = () => {
  const [isBottom, setIsBottom] = useState(false);
  const [useBlack, setUseBlack] = useState(false); // true => black, false => white
  const hostRef = useRef<HTMLDivElement>(null);

  // Scroll position (for Top/Scroll text)
  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, clientHeight, scrollHeight } = document.documentElement;
      setIsBottom(scrollTop + clientHeight >= scrollHeight - 10);
      scheduleUpdate(); // also update colors while scrolling
    };
    const onResize = () => scheduleUpdate();

    let ticking = false;
    const scheduleUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        updateColors();
      });
    };

    const getEffectiveBg = (el: Element | null): string => {
      // Walk up a few ancestors to find a non-transparent bg color
      let node: Element | null = el;
      for (let i = 0; i < 6 && node; i++) {
        const c = window.getComputedStyle(node).backgroundColor;
        if (c && c !== "transparent" && !/rgba?\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(c)) return c;
        node = (node as HTMLElement).parentElement;
      }
      return getComputedStyle(document.body).backgroundColor || "rgb(255,255,255)";
    };

    const updateColors = () => {
      const host = hostRef.current;
      if (!host) return;

      // sample the point just left of the button
      const rect = host.getBoundingClientRect();
      const x = rect.right - 20;
      const y = rect.top + rect.height / 2;

      let target: Element | null = document.elementFromPoint(x, y);
      if (target && host.contains(target)) {
        const stack = (document.elementsFromPoint?.(x, y) || []) as Element[];
        target = stack.find((el) => !host.contains(el)) || target;
      }

      const bg = getEffectiveBg(target);
      const nums = bg.match(/\d+(\.\d+)?/g)?.map(Number);
      if (!nums || nums.length < 3) return;
      const [r, g, b] = nums;

      // brightness (HSP-like) + saturation check
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      const maxc = Math.max(r, g, b);
      const minc = Math.min(r, g, b);
      const saturatedStrong = maxc - minc > 100 && maxc > 180; // catches vivid red/blue, etc.

      // Black on bright or highly saturated colors; white otherwise
      const chooseBlack = brightness > 150 || saturatedStrong;
      setUseBlack(chooseBlack);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // initial run
    onScroll();
    updateColors();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleScrollClick = () => {
    if (isBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  const color = useBlack ? "#000" : "#fff";

  return (
    <div
      ref={hostRef}
      className="scroll-button-container fixed right-4 top-[89%] transform -translate-y-1/2 z-50 md:top-[89%] sm:top-[80%]"
      style={{ pointerEvents: "none" }} // only inner content clickable
    >
      <div className="relative flex flex-col items-center gap-2 px-1 py-2" style={{ pointerEvents: "auto" }}>
        {/* Text */}
        <span
          className="text-sm"
          style={{
            writingMode: "vertical-lr",
            transform: "rotate(180deg)",
            letterSpacing: "0",
            lineHeight: "1",
            userSelect: "none",
            cursor: "default",
            color,
            transition: "color 120ms linear",
          }}
        >
          {isBottom ? "Top" : "Scroll"}
        </span>

        {/* Arrow (no circle / no rectangle) */}
        <button
          onClick={handleScrollClick}
          aria-label={isBottom ? "Scroll to top" : "Scroll to next section"}
          style={{ background: "transparent", border: "none", padding: 0 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 16 25"
            style={{ width: "1.5rem", height: "4rem", transition: "stroke 120ms linear" }}
            stroke={color}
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

      <style jsx>{`
        @keyframes lineGrow {
          0% { stroke-dashoffset: 20; }
          50% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -20; }
        }
        @media (max-width: 768px) {
          :global(.scroll-button-container) { top: 83%; }
          svg { width: 32px; height: 40px; }
          span { font-size: 10px; }
        }
      `}</style>
    </div>
  );
};

export default ScrollButton;
