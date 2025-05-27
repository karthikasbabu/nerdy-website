"use client";

import React from "react";
import bgImage from "@/images/soluhigh.png"; // Replace with your actual path

const DesignHeroSection = () => {
  return (
    <section
      className="bg-cover bg-center text-white py-32 px-6"
      style={{
        backgroundImage: `url(${bgImage.src})`,
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-light mb-6 flex flex-wrap justify-center gap-x-4">
          <span className="animated-text">DESIGN</span>
          <span className="animated-text">DEVELOP</span>
          <span className="animated-text">DELIVER</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10">
          From Vision to Reality is a concise and engaging phrase that highlights the transformation from an idea to a finished product.
        </p>
        <button className="inline-flex items-center px-6 py-3 border border-white rounded-full text-white font-medium hover:bg-white hover:text-black transition">
          Our Solutions
          <svg
            className="ml-2 w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Tailwind extension styles */}
      <style jsx>{`
        .animated-text {
          background: linear-gradient(270deg, #fbbf24, #f97316, #f43f5e, #3b82f6, #10b981);
          background-size: 1000% 1000%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textFlow 8s ease infinite;
        }

        @keyframes textFlow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </section>
  );
};

export default DesignHeroSection;
