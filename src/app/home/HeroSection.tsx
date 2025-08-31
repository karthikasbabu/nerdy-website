"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import whiteLogo from "@/images/nerdwhite.png";
import blackLogo from "@/images/nerdyblack.png"; // Add black logo
import "../../styles/globals.css";
import Image from "next/image";
import { useRouter } from "next/navigation";

const HeroSection: React.FC = () => {
  const router = useRouter();
  const [isBottom, setIsBottom] = useState(false);
  const [isOnWhite, setIsOnWhite] = useState(false);

  const handleContactClick = () => {
    router.push("/contactus");
  };
  const handleExploreClick = () => {
    router.push("/solutions");
  };
  const handleLogoClick = () => {
    router.push("/");
  };

  const handleScrollToNext = () => {
    if (isBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const checkScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } =
        document.documentElement;

      setIsBottom(scrollTop + clientHeight >= scrollHeight - 10);

      // Detect if hero section is fully scrolled (entering white section)
      const heroHeight =
        document.querySelector(".hero-section")?.clientHeight || 0;
      setIsOnWhite(scrollTop >= heroHeight - 100);
    };

    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const videoSource = "/videos/banner_4.mp4";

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
        <div
          className="logo-wrapper z-20 fixed top-6 left-6"
          onClick={handleLogoClick}
          style={{ cursor: "pointer" }}
        >
          <Image
            src={isOnWhite ? blackLogo : whiteLogo}
            alt="NERDIENCE"
            className="logo"
            priority
          />
        </div>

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
        className="scroll-button-container fixed right-4 top-[89%] transform -translate-y-1/2 z-50 md:top-[89%] sm:top-[80%]"
        style={{ pointerEvents: "auto" }}
      >
        <div className="relative flex flex-col items-center gap-2 px-1 py-2">
          <span
            className="scroll-text text-sm text-white" // Always white
            style={{
              writingMode: "vertical-lr",
              transform: "rotate(180deg)",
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
            className="scroll-button"
            style={{
              background: "transparent",
              border: "none",
              padding: 0,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 16 25"
              stroke="white" // Always white
              className="w-6 h-16"
              strokeWidth={0.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Arrowhead */}
              <path d={isBottom ? "M5 6l3-4 3 4" : "M5 18l3 4 3-4"} />
              {/* Animated Line */}
              <path
                d="M8 3v18"
                style={{
                  strokeDasharray: "20",
                  strokeDashoffset: isBottom ? "-20" : "20",
                  animation: `lineGrow ${
                    isBottom ? "reverse" : "normal"
                  } 2s linear infinite`,
                }}
              />
            </svg>
          </button>
        </div>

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
            :global(.scroll-button-container) {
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
