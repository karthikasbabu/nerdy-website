"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { motion } from "framer-motion"; // ✅ Import Framer Motion
import bgImage from "@/images/soluhigh.png"; // Replace with your actual path

const DesignHeroSection = () => {
  const router = useRouter();

  const navigateToSolutions = () => {
    router.push("/solutions"); // Redirect to the Solutions page
  };

  return (
    <section
      className="bg-cover bg-center text-white py-16 md:py-24 lg:py-32 px-6 sm:px-8 md:px-10 lg:px-20"
      style={{
        backgroundImage: `url(${bgImage.src})`,
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated Heading */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 flex flex-wrap justify-center gap-x-4"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span className="animated-text">UNLOCK THE</span>
          <span className="animated-text">POWER OF</span>
          <span className="animated-text">DATA & AI?</span>
        </motion.h1>

        {/* Animated Paragraph */}
        <motion.p
          className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 md:mb-10 px-4 sm:px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          From Vision to Reality is a concise and engaging phrase that highlights
          the transformation from an idea to a finished product.
        </motion.p>

        {/* Animated Button */}
        <motion.button
          className="inline-flex items-center px-6 sm:px-8 md:px-10 py-2 border border-white rounded-full text-white font-medium hover:bg-yellow-400 hover:text-black transition"
          onClick={navigateToSolutions}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Explore All Solutions
          <svg
            className="ml-2 w-4 sm:w-5 h-4 sm:h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>

      {/* Gradient Animated Text */}
      <style jsx>{`
        .animated-text {
          background: linear-gradient(
            90deg,
            #fefefe 0%,
            #ffd400 50%,
            #fc825e 100%
          );
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradientShift 5s ease infinite;
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </section>
  );
};

export default DesignHeroSection;
