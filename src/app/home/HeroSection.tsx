"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import logo from "@/images/nerdwhite.png"; // Replace with your logo path
import "../../styles/globals.css";

import { useRouter } from "next/navigation";

const HeroSection: React.FC = () => {
  const router = useRouter();
  const [isBottom, setIsBottom] = useState(false);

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
    if (isBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" }); // Scroll to next section
    }
  };

  useEffect(() => {
    const checkIfBottom = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setIsBottom(scrollTop + clientHeight >= scrollHeight - 10); // Adjust threshold as needed
    };

    window.addEventListener("scroll", checkIfBottom);
    return () => window.removeEventListener("scroll", checkIfBottom);
  }, []);

  const videoSource = "/videos/banner_4.mp4"; // Path relative to the public folder

  return (
    <>
      <section className="hero-section relative bg-black text-white min-h-[120vh] flex items-center justify-center">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={videoSource} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
         {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

        {/* Get in Touch Button */}
        <div className="contact-button-wrapper z-10">
          <Link href="/contactus?tab=enquiry">
            <button className="contact-button">Get in Touch</button>
          </Link>
        </div>

        {/* Logo */}
        <div className="logo-wrapper z-10" onClick={handleLogoClick} style={{ cursor: "pointer" }}>
          <img src={logo.src} alt="NERDIENCE Logo" className="logo" />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <h1 className="hero-title">Connected Future, Powered by Innovation.</h1>
          <p className="hero-subtitle">“Solving tomorrow&apos;s challenges, today.“</p>
          <button className="explore-button1" onClick={handleExploreClick}>
            Explore Our Solutions
          </button>
        </div>
      </section>

      {/* Scroll Button */}
      {/* <div className="fixed right-4 top-4/5 transform -translate-y-1/2 z-50 flex flex-col items-center">
<span
  className="scroll-text text-white text-sm mb-2"
  style={{
    animation: "fadeSlide 2s ease-in-out infinite",
    writingMode: "vertical-lr", // Align text vertically from bottom to top
    transform: "rotate(180deg)", // Flip the orientation for the desired flow
    letterSpacing: "0",
    lineHeight: "1",
    userSelect: "none",
    cursor: "default",
  }}
>
  {isBottom ? "Top" : "Scroll"}
</span>

  <button
    onClick={handleScrollToNext}
    aria-label={isBottom ? "Scroll to top" : "Scroll to next section"}
    className="scroll-button text-black rounded-full p-3"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 16 25"
      stroke="white"
      className="w-6 h-16"
      strokeWidth={0.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: isBottom ? "rotate(180deg)" : "none",
        transition: "transform 0.3s ease",
      }}
    >
      <path d="M8 2v18m-3-4l3 4 3-4" />
    </svg>
  </button>

  <style jsx>
    {`
      @keyframes fadeSlide {
        0% {
          opacity: 0;
          transform: translateY(10px);
        }
        50% {
          opacity: 1;
          transform: translateY(0);
        }
        100% {
          opacity: 0;
          transform: translateY(-10px);
        }
      }
    `}
  </style>
</div> */}



    </>
  );
};

export default HeroSection;
