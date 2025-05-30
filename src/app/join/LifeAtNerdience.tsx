"use client";

import Image from "next/image";
import React from "react";
import lifeImage from "@/images/serviceImage.jpg"; // Replace with the actual image path
import "../../styles/LifeAtNerdience.css";

const LifeAtNerdience: React.FC = () => {
  return (
    <section className="life-section">
      {/* Text Section */}
      <div className="text-section">
        <h1>Life at Nerdience</h1>
        <h2>A Place Where Tech Meets Trust</h2>
        <p>
          Life at Nerdience is driven by innovation, collaboration, and purpose.
          We foster a culture where creativity thrives, ideas are valued, and
          people feel empowered. With flexible work, continuous learning, and a
          supportive team, it&apos;s a space to grow, build meaningful tech, and
          enjoy the journey together.
        </p>
      </div>

      {/* Image Section */}
      <div className="image-section">
        <Image
          src={lifeImage}
          alt="Life at Nerdience"
          className="image"
          priority
        />
      </div>
    </section>
  );
};

export default LifeAtNerdience;
