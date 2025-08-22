"use client";

import React from "react";
import { motion } from "framer-motion";
import cloudHeroBg from "@/images/cloud-hero-bg.jpg"; // Replace with your actual hero image
import styles from "@/styles/CloudHeroSection.module.css";

const CloudHeroSection: React.FC = () => {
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
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          Cloud Platforms & <br /> Managed Services
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          Unlock efficiency and innovation with secure, scalable, and expertly managed cloud platforms.  
          From DevOps to DataOps, we help you build resilient, future-ready systems.
        </motion.p>

        {/* Optional CTA */}
        {/* 
        <motion.button
          className={styles.ctaButton}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
        >
          Explore Services
        </motion.button>
        */}
      </div>
    </section>
  );
};

export default CloudHeroSection;
