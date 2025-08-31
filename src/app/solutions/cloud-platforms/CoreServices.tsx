"use client";
import React from "react";
import { motion } from "framer-motion";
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

      {/* Cards */}
      <div className={styles.cardsWrapper}>
        {/* X OPS */}
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h3 className={styles.cardTitle}>X OPS</h3>
          <p className={styles.cardText}>
            Streamline operations with infrastructure as code, CI/CD pipelines, 
            and automated monitoring. Our X OPS solution helps you improve 
            deployment velocity, maintain service uptime, and ensure operational resilience.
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

        {/* X Cloud */}
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h3 className={styles.cardTitle}>X Cloud</h3>
          <p className={styles.cardText}>
            Achieve scalability, security, and performance through our 
            multi-cloud and hybrid cloud solutions. X Cloud empowers your 
            enterprise with custom cloud architectures, cost optimization, 
            and hands-free management.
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
