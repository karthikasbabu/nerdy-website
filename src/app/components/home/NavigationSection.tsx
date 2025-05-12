import React from "react";

interface NavigationSectionProps {
  title: string;
  bgColor: string; // Color code or class for the background
  children?: React.ReactNode;
  isStable?: boolean; // Determines if the card is stable
}

const NavigationSection: React.FC<NavigationSectionProps> = ({
  title,
  bgColor,
  children,
  isStable = false, // Default value is false, meaning it's not stable
}) => {
  return (
    <div
      className={`relative h-full ${isStable ? "stable-card" : "flip-card"}`}
      style={{
        backgroundColor: bgColor, // Use bgColor directly to set the card's background
        borderRadius: "12px", // Optional for better design
        overflow: "hidden", // Ensures content stays within rounded corners
      }}
    >
      <div className="flip-card-inner">
        {/* Front of the card */}
        <div
          className="flip-card-front flex items-center justify-center"
          style={{
            backgroundColor: bgColor, // Ensures the background color is consistent
            height: "100%", // Make sure the front side covers the entire card
            width: "100%",
          }}
        >
          {!children ? (
            <h1 className="text-2xl font-bold">{title}</h1>
          ) : (
            children
          )}
        </div>
      </div>
    </div>
  );
};

export default NavigationSection;
