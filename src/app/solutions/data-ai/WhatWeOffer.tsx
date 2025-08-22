"use client";
import React from "react";
import { motion } from "framer-motion"; // ✅ Import Framer Motion
import styles from "@/styles/WhatWeOffer.module.css"; // Import the CSS module

const WhatWeOffer = () => {
  return (
    <section className={styles.offerSection}>
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }} // ✅ Animate only once when in view
      >
        What We Offer
      </motion.h2>

      <motion.p
        className={styles.paragraph}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Businesses thrive on data-driven decisions. Our Data & AI solutions empower
        organizations to unlock hidden insights, predict outcomes, and drive smarter
        strategies with precision and speed.
      </motion.p>
    </section>
  );
};

export default WhatWeOffer;
