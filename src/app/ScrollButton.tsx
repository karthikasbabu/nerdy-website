"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ScrollButton = () => {
  const [showTop, setShowTop] = useState(false);

  // Show button after scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Scroll to bottom
  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      {/* Down Button */}
      <motion.button
        onClick={scrollToBottom}
        className="p-3 rounded-full bg-yellow-400 text-black shadow-lg hover:bg-black hover:text-white transition font-extrabold text-2xl"
        whileHover={{ scale: 1.1 }}
      >
        ↓
      </motion.button>

      {/* Up Button (visible only after scrolling) */}
      {showTop && (
        <motion.button
          onClick={scrollToTop}
          className="p-3 rounded-full bg-yellow-400 text-black shadow-lg hover:bg-black hover:text-white transition font-extrabold text-2xl"
          whileHover={{ scale: 1.1 }}
        >
          ↑
        </motion.button>
      )}
    </div>
  );
};

export default ScrollButton;
