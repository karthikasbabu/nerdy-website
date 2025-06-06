"use client";
import { useRouter } from "next/navigation";
import React from "react";
import bgImage from "@/images/soluhigh.png"; // Replace with your actual path

const DesignHeroSection = () => {
  const router = useRouter();

  const navigateToSolutions = () => {
    router.push("/solutions"); // Redirect to the Solutions page
  };

  return (
    <section
      className="bg-cover bg-center text-white py-16 md:py-24 lg:py-32 px-6 sm:px-8 md:px-10 lg:px-20"
      style={{
        backgroundImage: `url(${bgImage.src})`,
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 flex flex-wrap justify-center gap-x-4">
          <span className="animated-text">WE DESIGN,</span>
          <span className="animated-text">WE DEVELOP,</span>
          <span className="animated-text">WE DELIVER</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 md:mb-10 px-4 sm:px-6">
          Transform your ideas into tangible success. From initial concept to final deployment, we&apos;re with you every step of the way.
        </p>
        <button
          className="inline-flex items-center px-6 sm:px-8 md:px-10 py-2 border border-white rounded-full text-white font-medium hover:bg-yellow-400 hover:text-black transition"
          onClick={navigateToSolutions}
        >
          Our Solutions
          <svg
            className="ml-2 w-4 sm:w-5 h-4 sm:h-5"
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
          background: linear-gradient(90deg, #fefefe 0%, #ffd400 50%, #fc825e 100%);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradientShift 5s ease infinite;
        }

        @keyframes gradientShift {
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
