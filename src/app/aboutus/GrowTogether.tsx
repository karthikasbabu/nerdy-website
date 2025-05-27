"use client";

import React from "react";
import growImage from "@/images/growtogether.png"; // Replace with your actual image path

const GrowTogetherSection = () => {
  return (
    <section className="bg-gradient-to-b from-yellow-300 to-white py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Text Section */}
        <div className="flex-1">
          <h2 className="text-5xl font-semibold text-black mb-6">
            Let’s Grow <br /> Together!
          </h2>
          <p className="text-lg text-black mb-8">
            At Nerdience, we are all about creating a habitat that lets you grow stronger roots and larger branches. Together let’s make a fruitful journey!
          </p>
          <button className="inline-flex items-center px-6 py-3 border border-black rounded-full text-black font-medium hover:bg-black hover:text-white transition">
            Explore opportunities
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

        {/* Image Section */}
        <div className="flex-1">
          <img
            src={growImage.src}
            alt="Happy team member"
            className="w-full max-w-sm rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default GrowTogetherSection;
