"use client";

import React, { useState, useEffect } from "react";
import NavigationSection from "./NavigationSection";
import '../../../styles/global.css';

const NavigationGrid: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Update the state on component mount
    updateScreenSize();

    // Add an event listener for screen resize
    window.addEventListener("resize", updateScreenSize);

    // Cleanup the event listener on unmount
    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);

  return (
    <div className="grid grid-cols-3 grid-rows-2 h-screen font-poppins perspective">
      <NavigationSection title="About" bgColor="#FFDB29;" />
      <NavigationSection title="Solution" bgColor="#FFD400;" />
      <NavigationSection title="Case Studies" bgColor="#FFDB29;" />
      <NavigationSection title="Join" bgColor="#FFD400;" />
      <NavigationSection title="Contact" bgColor="#FFDB29;" />
      <NavigationSection
        title="Start with a New Project Plan"
        bgColor="#FFD400"
        isStable
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            textAlign: "justify",
            padding: isMobile ? "50px 20px" : "185px 71px", // Adjust padding for smaller screens
          }}
        >
          <p
            style={{
              fontSize: isMobile ? "14px" : "16px", // Adjust font size
              fontStyle: "normal",
              fontWeight: "500",
              lineHeight: "1.5",
              color: "#000",
              paddingRight: isMobile ? "0" : "107px", // Remove right padding for smaller screens
            }}
          >
            Start with a New Project Plan
          </p>

          <h3
            style={{
              fontSize: isMobile ? "24px" : "32px", // Adjust font size
              fontStyle: "normal",
              fontWeight: "500",
              lineHeight: "1.5",
              marginBottom: "15px",
            }}
          >
            Let’s build your Ideas
          </h3>

          <form
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                position: "relative",
                width: isMobile ? "200px" : "300px", // Adjust width for smaller screens
                left: isMobile ? "0" : "-19px", // Adjust alignment
              }}
            >
              <input
                type="email"
                placeholder="enter your email"
                style={{
                  padding: "5px",
                  fontSize: "15px",
                  border: "none",
                  outline: "none",
                  width: "70%",
                  borderBottom: "2px solid #000",
                  textAlign: "left",
                  paddingLeft: "0px",
                  boxSizing: "border-box",
                }}
              />

              <button
                type="submit"
                style={{
                  position: "absolute",
                  top: "0",
                  right: isMobile ? "0" : "-16px", // Adjust position for smaller screens
                  padding: "10px 16px",
                  fontSize: "15px",
                  backgroundColor: "#FFF",
                  color: "#000",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontWeight: "500",
                  textAlign: "center",
                  width: "97px",
                  height: "auto",
                }}
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </NavigationSection>
    </div>
  );
};

export default NavigationGrid;
