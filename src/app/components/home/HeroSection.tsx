"use client";

import React from "react";
import heroImage from "@/images/herosection.png"; // Replace with your image path
import logo from "@/images/nerdwhite.png"; // Replace with your logo path
import '../../../styles/globals.css';
import { useRouter } from 'next/navigation';

const HeroSection: React.FC = () => {
  const router = useRouter();

  const handleContactClick = () => {
    router.push('/contactus'); // navigate to contactus page
  };

  return (
    <section
      className="hero-section relative bg-black text-white min-h-[120vh] flex items-center justify-center"
      style={{
        backgroundImage: `url(${heroImage.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Get in Touch Button */}
      <div className="contact-button-wrapper">
        <button className="contact-button" onClick={handleContactClick}>
          Get in Touch
        </button>
      </div>

      {/* Logo */}
      <div className="logo-wrapper">
        <img
          src={logo.src}
          alt="NERDIENCE Logo"
          className="logo"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="hero-title">
          Innovating the Future Technology
        </h1>

        <p className="hero-subtitle">
          “Next-Gen Solutions for a Connected World”
        </p>

        <button className="explore-button">
          Explore Our Solutions
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
