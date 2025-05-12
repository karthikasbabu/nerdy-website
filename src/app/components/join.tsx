"use client";
import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Join() {
  return (
    <section className="bg-gradient-to-b from-yellow-300 via-yellow-100 to-white px-6 py-16 md:px-20 flex flex-col md:flex-row items-center justify-between gap-10 rounded-2xl">
      
      {/* Left Text Section */}
      <div className="max-w-xl">
        <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight">
          Let’s Grow <br /> Together!
        </h2>
        <p className="text-lg text-gray-700 mt-6">
          At Nerdience, we are all about creating a habitat that lets you grow stronger roots and larger branches. Together let’s make a fruitful journey!
        </p>

        {/* Button */}
        <button className="mt-8 px-6 py-3 border border-black rounded-full flex items-center gap-2 hover:bg-black hover:text-white transition-colors">
          Explore opportunities
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Right Image Section */}
      <div className="flex-shrink-0">
        <Image
          src="/join-image.jpg" // <- replace this with the actual image path in your `public/` folder
          alt="Happy employee"
          width={300}
          height={300}
          className="rounded-3xl object-cover w-[300px] h-[300px]"
        />
      </div>
    </section>
  );
}
