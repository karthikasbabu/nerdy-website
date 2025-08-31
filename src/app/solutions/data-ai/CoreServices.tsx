"use client";
import React from "react";
import { motion } from "framer-motion"; // ✅ import Framer Motion
import styles from "@/styles/CoreServices.module.css";

const CoreServices = () => {
  return (
    <section className={styles.coreServices}>
      {/* Section Title */}
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Our Core Services
      </motion.h2>

      <div className={styles.cardsWrapper}>
        {/* Card 1 - Data Lakes & BI */}
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>Data Lakes & BI</h3>
          <p className={styles.cardText}>
            Enable seamless data integration, reporting, and analytics with our
            enterprise-grade BI platforms. Empower stakeholders with real-time
            insights and dashboards.
          </p>
          <a href="/contactus?let'scollaborate" className={styles.button}>
            <span>Learn More</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className={styles.icon}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>

        {/* Card 2 - AI & ML */}
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>AI & ML</h3>
          <p className={styles.cardText}>
            Leverage machine learning and AI-driven automation to improve customer
            experiences, optimize operations, and accelerate innovation.
          </p>
          <a href="/contactus?let'scollaborate" className={styles.button}>
            <span>Learn More</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className={styles.icon}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CoreServices;
