import React from "react";

interface NavigationSectionProps {
  title: string;
  bgColor: string;
  children?: React.ReactNode;
}

const NavigationSection: React.FC<NavigationSectionProps> = ({
  title,
  bgColor,
  children,
}) => {
  return (
    <div className="relative h-full flip-card">
      <div className="flip-card-inner">
        {/* Front of the card */}
        <div className={`flip-card-front flex items-center justify-center ${bgColor}`}>
          {!children ? (
            <h1 className="text-2xl font-bold">{title}</h1>
          ) : (
            children
          )}
        </div>
        {/* Back of the card */}
        <div className="flip-card-back flex items-center justify-center bg-black text-white">
          <h1 className="text-xl font-semibold">Details about {title}</h1>
        </div>
      </div>
    </div>
  );
};

export default NavigationSection;
