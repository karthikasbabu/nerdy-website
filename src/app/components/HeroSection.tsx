import React from "react";
import heroImage from "@/images/herosection.png"; // Replace with your image path
import logo from "@/images/logo.png"; // Replace with your logo path
import '../../styles/global.css';

const HeroSection: React.FC = () => {
  return (
    <section
      className="relative bg-black text-white min-h-[120vh] flex items-center justify-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 1)), url(${heroImage.src})`,
        backgroundSize: "100%", // Stretch to fill both width and height
        backgroundPosition: "center",
        objectFit: "cover",
        backgroundRepeat: "no-repeat",

      }}
      
      
    >
      {/* Get in Touch Button */}
      <div className="contact-button-wrapper">
        <button className="contact-button">
          Get in Touch
        </button>
      </div>

      {/* Logo */}
      <div className="absolute top-8 left-8 z-20 logo-wrapper">
        <img
          src={logo.src}
          alt="NERDIENCE Logo"
          className="logo"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1
          style={{
            fontFamily: "Poppins",
            fontSize: "50px",
            fontStyle: "normal",
            fontWeight: "600",
            lineHeight: "normal",
            backgroundImage: "linear-gradient(90deg, #F8D681 0%, #FFF 58.65%, #F2AE02 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            justifyContent: "center",
            paddingTop: "150px",
            marginBottom: "10px", // Adjust this to control the gap
          }}
        >
          Innovating the Future Technology
        </h1>

        <p
          style={{
            color: "#FFFAEC",
            textAlign: "center",
            fontFamily: "Poppins",
            fontSize: "20px",
            fontStyle: "normal",
            fontWeight: "400",
            lineHeight: "normal",
            alignSelf: "stretch",
            wordWrap: "break-word",
            marginTop: "0px", // Ensure no additional gap above the paragraph
          }}
        >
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
