"use client";

import React, { useEffect, useState } from "react";

// Slideshow image arrays
const missionImages = [
  "/images/mission1.jpg",
  "/images/mission2.jpg",
  "/images/mission3.jpg",
];

const visionImages = [
  "/images/vision1.jpg",
  "/images/vision2.jpg",
  "/images/vision3.jpg",
];

const OurStorySection = () => {
  const [missionIndex, setMissionIndex] = useState(0);
  const [visionIndex, setVisionIndex] = useState(0);

  // Mission slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setMissionIndex((prev) => (prev + 1) % missionImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Vision slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setVisionIndex((prev) => (prev + 1) % visionImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#f5c400] text-black px-6 py-24">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-5xl font-semibold mb-8">Our Story</h2>

        {/* Description */}
        <p className="text-lg leading-relaxed mb-6">
          Nerdience is a future-forward IT solutions company that bridges intelligence with innovation. From startups to enterprises, we help organizations transform digitally through cutting-edge technologies, seamless cloud solutions, AI-driven insights, and product engineering.
        </p>
        <p className="text-lg leading-relaxed mb-12">
          Founded by passionate technologists, Nerdience is driven by one mission — to turn complex challenges into scalable, elegant solutions. With a global presence and a commitment to quality, we’re proud to be the tech force behind some of tomorrow’s most impactful platforms.
        </p>

        {/* Mission and Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-white/80 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300">
            <img
              src={missionImages[missionIndex]}
              alt="Our Mission"
              className="w-full h-48 object-cover transition-all duration-700"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
              <p className="text-sm text-black">
                To empower our clients' success by consistently delivering exceptional, reliable solutions and services, fostered by a culture of integrity, continuous improvement, and mutual respect within an empowered team.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="bg-white/80 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300">
            <img
              src={visionImages[visionIndex]}
              alt="Our Vision"
              className="w-full h-48 object-cover transition-all duration-700"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
              <p className="text-sm text-black">
                To be recognized as the leading and most trusted partner in our industry, setting the benchmark for reliability, innovation, and client success.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;
