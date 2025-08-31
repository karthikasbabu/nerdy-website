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
          <h3 className={styles.cardTitle}>Consulting Services</h3>
          <p className={styles.cardText}>
          We help businesses align technology with strategy, ensuring scalability and efficiency. Our experts guide you through digital challenges with tailored solutions.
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
          <h3 className={styles.cardTitle}>Web Apps</h3>
          <p className={styles.cardText}>
          Create powerful, responsive web applications that deliver seamless performance across platforms. From concept to deployment, we ensure speed, security, and scalability.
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

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>Mobile Apps</h3>
          <p className={styles.cardText}>
          Deliver engaging mobile experiences with custom-built iOS, Android, and cross-platform apps. We focus on usability, performance, and business impact.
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

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>CMS</h3>
          <p className={styles.cardText}>
          Manage content with ease using flexible and secure Content Management Systems. Our CMS solutions streamline publishing and improve digital workflows.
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

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>Automations</h3>
          <p className={styles.cardText}>
          Eliminate manual tasks with intelligent automation that enhances productivity. We design solutions to accelerate workflows and reduce operational costs.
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

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>Ecommerce Solution</h3>
          <p className={styles.cardText}>
          Build scalable and conversion-focused ecommerce platforms tailored to your business. From storefront design to secure payment systems, we’ve got you covered.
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

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>Platform Engineering</h3>
          <p className={styles.cardText}>
          Architect and deliver resilient platforms designed for growth and performance. Our engineering approach ensures reliability, security, and future readiness.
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

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>CI/CD & Dev Experiences</h3>
          <p className={styles.cardText}>
          Accelerate product delivery with modern CI/CD pipelines and DevOps practices. Empower teams with streamlined workflows and faster release cycles.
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


        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>Roll Out Strategy</h3>
          <p className={styles.cardText}>
          Ensure successful product launches with well-structured rollout strategies. We minimize risks and maximize adoption through planning and execution.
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

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>Observability</h3>
          <p className={styles.cardText}>
          Gain full visibility into your systems with advanced monitoring and analytics. Our observability solutions detect issues early and improve performance.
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

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className={styles.cardTitle}>Application Modernization</h3>
          <p className={styles.cardText}>
          Upgrade legacy systems with modern architectures and technologies. We help you stay competitive with scalable, cloud-native applications.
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
