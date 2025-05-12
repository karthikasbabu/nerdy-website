import React from "react";

interface NavigationSectionProps {
  title: string;
  bgColor: string;
  children?: React.ReactNode;
  isStable?: boolean; // New prop to determine if the card is stable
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
    >
      <div className="flip-card-inner">
        {/* Front of the card */}
        <div className={`flip-card-front flex items-center justify-center ${bgColor}`}>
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
