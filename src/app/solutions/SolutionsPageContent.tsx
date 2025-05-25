"use client";
import '../../styles/globals.css';
import React from "react";
import solutionsbg from "@/images/solutionsbg.png"; // Replace with your image path



const SolutionPage: React.FC = () => {
   const handleScrollToNext = () => {
  window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
};

  return (
    <section
      className="solutionsbg relative  text-white min-h-[120vh] flex items-center justify-center"
      style={{
        backgroundImage: `url(${solutionsbg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="hero-title">
          Smart Solutions, Real Results.
        </h1>

        <p className="hero-subtitle">
          From startups to enterprises, we design, develop, and deliver<br></br>end-to-end tech solutions tailored to business goals.
        </p>

        <button className="explore-button">
          Talk to Us
        </button>
      </div>
      <div className="fixed right-4 top-5/6 transform -translate-y-1/2 z-50">
  <button
    onClick={handleScrollToNext}
    aria-label="Scroll to next section"
    className="scroll-button bg-white text-black rounded-full p-3 shadow-lg hover:bg-black hover:text-white transition-colors duration-300 animate-bounce-smooth"
    style={{
      animationTimingFunction: "cubic-bezier(0.4, 0, 0.6, 1)",
      animationDuration: "1.5s",
      animationIterationCount: "infinite",
      animationDirection: "alternate",
    }}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      className="w-10 h-10"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14m-7-7l7 7 7-7" />
    </svg>
  </button>
</div>
    </section>
  );
};

export default SolutionPage;
