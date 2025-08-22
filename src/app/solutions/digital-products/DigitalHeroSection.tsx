"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion"; // ✅ Import Framer Motion
import cloudHeroBg from "@/images/cloud-hero-bg.jpg"; // Replace with your actual hero image
import styles from "@/styles/CloudHeroSection.module.css";

const DigitalHeroSection: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `url(${cloudHeroBg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className={styles.overlay}></div>

      {/* Content */}
      <div className={styles.content}>
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
         Digital Products
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          Build future-ready apps, platforms, and experiences with cutting-edge 
          technology, seamless design, and scalable architecture.
        </motion.p>

        {/* Optional CTA button with hover effect */}
        {/* <motion.button
          className={styles.ctaButton}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Explore Services →
        </motion.button> */}
      </div>
    </section>
  );
};

export default DigitalHeroSection;
