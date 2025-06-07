"use client";
import React, { useEffect, useState } from "react";
import '../../styles/globals.css';
import aboutimage from "@/images/aboutbg.png"; // Replace with your image path



const ContentPage: React.FC = () => {
  const [isBottom, setIsBottom] = useState(false);
  const handleViewStoryClick = () => {
  const rolesSection = document.getElementById('story');
  if (rolesSection) {
    rolesSection.scrollIntoView({ behavior: 'smooth' });
  }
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
  return (
    <section
      className="solutionsbg relative  text-white min-h-[120vh] flex items-center justify-center"
      style={{
        backgroundImage: `url(${aboutimage.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="hero-title1">
        Who We Are
        </h1>

        <p className="hero-subtitle1">
        “We drive innovation through a powerful blend of intelligence, experience, and engineering.Our team leverages deep industry knowledge and cutting-edge technical expertise to deliver intelligent, engineered solutions that push boundaries and create real-world impact. We&apos;re committed to transforming challenges into opportunities, building on a foundation of proven experience and a relentless pursuit of excellence.”</p>

        <button className="explore-button" onClick={handleViewStoryClick}>
        Get to Know Us        </button>
      </div>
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
    </section>
  );
};

export default ContentPage;
