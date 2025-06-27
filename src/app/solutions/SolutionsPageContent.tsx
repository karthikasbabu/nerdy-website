"use client";
import "../../styles/globals.css";
import React, { useEffect } from "react";
import solutionsbg from "@/images/solutionsbg.png"; // Replace with your image path
import whatsappIcon from "../../images/whatsapp.png";

const SolutionPage: React.FC = () => {
  
  return (
    <section
      className="section solutionsbg relative text-white min-h-[120vh] flex items-center justify-center" data-bg-color="dark"
      style={{
        backgroundImage: `url(${solutionsbg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="relative z-10 text-center px-6">
        <h1 className="hero-title">Your Vision. Our Smart Solutions. Tangible Results.</h1>
        <p className="hero-subtitle2">
          Partner with us to transform your business. We design, develop, and deliver custom, end-to-end tech solutions specifically crafted to meet the diverse needs of startups and enterprises, turning your strategic goals into reality.
        </p>
      </div>
    </section>
  );
};

export default SolutionPage;
