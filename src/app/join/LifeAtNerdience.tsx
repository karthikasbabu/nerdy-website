"use client";

import Image from "next/image";
import React from "react";
import lifeImage from "@/images/serviceImage.jpg"; // Replace with the actual image path

const LifeAtNerdience: React.FC = () => {
  return (
    <section
      className="flex flex-col md:flex-row items-center justify-between px-[160px] py-16 font-poppins min-h-screen"
      style={{
        background: "linear-gradient(180deg, #FFD400 0%, rgba(255, 212, 0, 0.60) 100%)",
      }}
    >
      {/* Text Section */}
      <div className="md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-[60px] font-400 text-black leading-tight">
          Life at Nerdience
        </h1>
        <h2 className="text-[28px] font-400 text-black">
          A Place Where Tech Meets Trust
        </h2>
        <p className="text-[22px] font-400 text-black leading-relaxed">
          Life at Nerdience is driven by innovation, collaboration, and purpose.
          We foster a culture where creativity thrives, ideas are valued, and
          people feel empowered. With flexible work, continuous learning, and a
          supportive team, it's a space to grow, build meaningful tech, and
          enjoy the journey together.
        </p>
      </div>

      {/* Image Section */}
      <div className="md:w-1/4 flex justify-center mt-10 md:mt-0">
        <Image
          src={lifeImage}
          alt="Life at Nerdience"
          className="rounded-lg shadow-xl"
          priority
          style={{
            width: "300px",
            height: "500px", // Increased height to enhance the image size
            objectFit: "cover",
          }}
        />
      </div>
    </section>
  );
};

export default LifeAtNerdience;
