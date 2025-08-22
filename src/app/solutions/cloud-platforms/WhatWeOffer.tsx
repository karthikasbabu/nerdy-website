"use client";
import React from "react";
import { motion } from "framer-motion"; // ✅ Framer Motion
import styles from "@/styles/WhatWeOffer.module.css";

const WhatWeOffer = () => {
  return (
    <section className={styles.offerSection}>
      {/* Title */}
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        What We Offer
      </motion.h2>

      {/* Paragraph */}
      <motion.p
        className={styles.paragraph}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Businesses thrive on data-driven decisions. Our Data & AI solutions
        empower organizations to unlock hidden insights, predict outcomes, and
        drive smarter strategies with precision and speed.
      </motion.p>
    </section>
  );
};

export default WhatWeOffer;
