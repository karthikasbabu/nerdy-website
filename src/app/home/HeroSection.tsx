"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import logo from "@/images/nerdwhite.png"; // Replace with your logo path
import "../../styles/globals.css";
import Image from 'next/image';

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
      window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to the top
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" }); // Scroll to the next section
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
         <Image 
  src={logo} // Optional fallback if logo.src is undefined
  alt="NERDIENCE"
  className="logo"/>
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
      <div
        className="fixed right-4 top-[89%] transform -translate-y-1/2 z-50 flex flex-col items-center md:top-[89%] sm:top-[80%]"
      >
        {/* Text with black outline */}
        <span
          className="scroll-text text-white text-sm mb-2"
          style={{
            writingMode: "vertical-lr",
            transform: "rotate(180deg)",
            letterSpacing: "0",
            lineHeight: "1",
            userSelect: "none",
            cursor: "default",
            textShadow:
              "-1px -1px 0 black, 1px -1px 0 black, -1px 1px 0 black, 1px 1px 0 black",
          }}
        >
          {isBottom ? "Top" : "Scroll"}
        </span>

        {/* Arrow with black outline */}
        <button
          onClick={handleScrollToNext}
          aria-label={isBottom ? "Scroll to top" : "Scroll to next section"}
          className="scroll-button"
          style={{
            background: "transparent", // keep transparent
            border: "none", // no filled circle
            padding: 0,
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 16 25"
            className="w-6 h-16"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Arrowhead with black outline */}
            <path
              d={isBottom ? "M5 6l3-4 3 4" : "M5 18l3 4 3-4"}
              stroke="black"
              strokeWidth={2}
            />
            <path
              d={isBottom ? "M5 6l3-4 3 4" : "M5 18l3 4 3-4"}
              stroke="white"
              strokeWidth={0.8}
            />

            {/* Line with black outline */}
            <path d="M8 3v18" stroke="black" strokeWidth={2} />
            <path
              d="M8 3v18"
              stroke="white"
              strokeWidth={0.8}
              style={{
                strokeDasharray: "20",
                strokeDashoffset: isBottom ? "-20" : "20",
                animation: `lineGrow ${isBottom ? "reverse" : "normal"} 2s linear infinite`,
              }}
            />
          </svg>
        </button>

        <style jsx>{`
          @keyframes lineGrow {
            0% {
              stroke-dashoffset: 20;
            }
            50% {
              stroke-dashoffset: 0;
            }
            100% {
              stroke-dashoffset: -20;
            }
          }
          @media (max-width: 768px) {
            div {
              top: 83%;
            }
            svg {
              width: 32px;
              height: 40px;
            }
            .scroll-text {
              font-size: 10px;
            }
          }
        `}</style>
      </div>



    </>
  );
};

export default HeroSection;