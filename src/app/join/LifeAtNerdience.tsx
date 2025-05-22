"use client";

import Image from "next/image";
import React from "react";
import lifeImage from "@/images/serviceImage.jpg"; // Replace with the actual image path

const LifeAtNerdience: React.FC = () => {
  return (
    <section
      className="min-h-screen flex flex-col md:flex-row items-center justify-center px-10 md:px-40 py-16 font-poppins"
      style={{
        background: "linear-gradient(180deg, #FFD400 0%, rgba(255, 212, 0, 0.60) 100%)",
      }}
    >
      {/* Text Section */}
      <div className="md:w-1/2 text-center md:text-left space-y-8 md:mr-[84px]">
        <h1 className="text-[60px] font-400 text-black leading-tight max-w-[640px]">
          Life at Nerdience
        </h1>
        <h2 className="text-[30px] font-400 text-black max-w-[640px]">
          A Place Where Tech Meets Trust
        </h2>
        <p className="text-[22px] font-400 text-black leading-relaxed max-w-[640px]">
          Life at Nerdience is driven by innovation, collaboration, and purpose. We foster a culture where creativity thrives, ideas are valued, and people feel empowered. With flexible work, continuous learning, and a supportive team, it's a space to grow, build meaningful tech, and enjoy the journey together.
        </p>
      </div>

      {/* Image Section */}
      <div className="md:w-auto mt-10 md:mt-0 flex justify-center">
        <Image
          src={lifeImage}
          alt="Life at Nerdience"
          className="rounded-xl shadow-lg"
          priority
          style={{
            width: "314px",
            height: "630px",
            objectFit: "cover",
          }}
        />
      </div>
    </section>
  );
};

export default LifeAtNerdience;
