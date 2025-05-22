"use client";

import React from "react";
import heroImage from "@/images/herosection.png"; // Replace with your image path
import logo from "@/images/nerdwhite.png"; // Replace with your logo path
import "../../../styles/globals.css";
import { useRouter } from "next/navigation";

const HeroSection: React.FC = () => {
  const router = useRouter();

  const handleContactClick = () => {
    router.push("/contactus"); // navigate to contactus page
  };
  const handleExploreClick = () => {
    router.push("/solutions");
  };
  const handleLogoClick = () => {
    router.push("/");
  };

  const handleScrollToNext = () => {
  window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
};




  return (
    <>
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
        <div className="logo-wrapper" onClick={handleLogoClick} style={{ cursor: "pointer" }}>
      <img src={logo.src} alt="NERDIENCE Logo" className="logo" />
    </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <h1 className="hero-title">Innovating the Future Technology</h1>

          <p className="hero-subtitle">“Next-Gen Solutions for a Connected World”</p>

          <button
        className="explore-button"
        onClick={handleExploreClick}
      >
        Explore Our Solutions
      </button>
        </div>
      </section>

      {/* Scroll Down Button fixed to the right */}
      {/* Scroll Down Button fixed to the right with bounce animation */}
<div className="fixed right-4 top-5/6 transform -translate-y-1/2 z-50">
  <button
    onClick={handleScrollToNext}
    aria-label="Scroll to next section"
    className="scroll-button bg-white text-black rounded-full p-3 shadow-lg hover:bg-black hover:text-white transition-colors duration-300 animate-bounce-smooth"
    style={{
      animationTimingFunction: "cubic-bezier(0.4, 0, 0.6, 1)",
      animationDuration: "1.5s",
      animationIterationCount: "infinite",
      animationDirection: "alternate",
    }}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      className="w-10 h-10"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14m-7-7l7 7 7-7" />
    </svg>
  </button>
</div>



    </>
  );
};

export default HeroSection;
