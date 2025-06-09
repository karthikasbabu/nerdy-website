'use client';

import Image from "next/image";
import React from "react";
import lifeImage from "@/images/serviceImage.jpg"; // Replace with the actual image path
import "../../styles/LifeAtNerdience.css";

const LifeAtNerdience: React.FC = () => {
  return (
    <section className="life-section">
      {/* Text Section */}
      <div className="text-section">
        <h1>Life at Nerdience:</h1>
        <h2>Cultivating Excellence Through Collaboration</h2>
        <p>
          <b>Discover a career where your passion for technology meets a culture of genuine trust.</b> 
          Life at Nerdience is defined by our commitment to <b>innovation, collaboration, and a shared purpose.</b>
          We foster a dynamic environment where:
        </p>
        <ul>
          <li>Your ideas are celebrated, and your contributions make a tangible impact.</li>
          <li>You&apos;ll feel empowered to explore new solutions and push boundaries.</li>
          <li>Flexible work options provide the freedom you need.</li>
          <li>Continuous learning opportunities ensure your skills are always evolving.</li>
          <li>A supportive and cohesive team makes coming to work a rewarding experience.</li>
        </ul>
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
