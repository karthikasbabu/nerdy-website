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
        <h2>Cultivating Excellence Through Collaboration</h2>
        <p>
        Discover a career where your passion for technology meets a culture of genuine trust.
        Life at Nerdience is defined by our commitment to innovation, collaboration, and a shared purpose.
        We foster a dynamic environment where:<br></br>
        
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
