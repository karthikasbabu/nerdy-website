"use client";

import React from "react";

const coreValues = [
  {
    title: "Integrity and Trust",
    description:
      "We are dedicated to understanding and exceeding client expectations, prioritizing exceptional service delivery and achieving maximum client satisfaction in every endeavor.",
  },
  {
    title: "Client-Centric Excellence",
    description:
      "We are dedicated to understanding and exceeding client expectations, prioritizing exceptional service delivery and achieving maximum client satisfaction in every endeavor.",
  },
  {
    title: "Industry Leadership",
    description:
      "We strive to be innovators and trendsetters, setting high standards and pioneering advancements within our field for the benefit of our peers and the broader industry.",
  },
  {
    title: "Commitment to Excellence",
    description:
      "We are driven by a relentless pursuit of continuous improvement and innovation, aiming for the highest standards of quality and performance in every aspect of our work.",
  },
  {
    title: "Mutual Respect",
    description:
      "We foster an environment of mutual respect and trust, treating all individuals with dignity and ensuring professional and considerate interactions at all levels.",
  },
  {
    title: "Empowered Team",
    description:
      "We recognize that our people are our most valuable asset. We are committed to supporting our colleagues, fostering a collaborative and inclusive culture, and empowering individuals to contribute their best without rigid hierarchical barriers.",
  },
];

const CoreValuesSection = () => {
  return (
    <section className="bg-gradient-to-b from-white to-yellow-100 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-12 text-black">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreValues.map((value, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-white to-yellow-200 text-left shadow-md rounded-xl p-6 transition-transform hover:scale-[1.02]"
            >
              <h3 className="text-xl font-semibold text-black mb-3">{value.title}</h3>
              <p className="text-gray-800">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValuesSection;
