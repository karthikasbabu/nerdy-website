"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import "../../styles/ServicesPage.css";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerList = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const listItem = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const ServicesPage: React.FC = () => {
  return (
    <div className="services-page" data-bg-color="light">
      {/* ======================== Cloud ======================== */}
      <section className="service-block" data-bg-color="light">
        <div className="service-grid inverse">
          <motion.div
            className="service-media"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.35 }}
          >
            <video
              src="/videos/cloud.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="media-img"
            />
          </motion.div>

          <motion.div
            className="service-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="service-title">Cloud Platforms &amp; Managed Services</h2>

            <motion.ul
              className="service-list"
              variants={staggerList}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              <motion.li className="list-row hoverable" variants={listItem}>
                X OPS
              </motion.li>
              <motion.li className="list-row hoverable" variants={listItem}>
                X Cloud
              </motion.li>
            </motion.ul>

            <Link className="explore-link" href="/solutions/cloud-platforms">
              Explore Cloud Platform &amp; Managed Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ======================== Digital Products ======================== */}
      <section className="service-block" data-bg-color="light">
        <div className="service-grid">
          <motion.div
            className="service-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="service-title">Digital Products</h2>

            <motion.ul
              className="service-list"
              variants={staggerList}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              {[
                "Consulting Services",
                "Web Apps",
                "Mobile Apps",
                "CMS",
                "Automations",
                "Ecommerce Solution",
                "Platform Engineering",
                "CI/CD & Dev Experiences",
                "Roll out Strategy",
                "Observability",
                "Application Modernization",
              ].map((label) => (
                <motion.li key={label} className="list-row hoverable" variants={listItem}>
                  {label}
                </motion.li>
              ))}
            </motion.ul>

            <Link className="explore-link" href="/solutions/digital-products">
              Explore Digital Products
            </Link>
          </motion.div>

          <motion.div
            className="service-media"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.35 }}
          >
            <video
              src="/videos/digital.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="media-img"
            />
          </motion.div>
        </div>
      </section>

      {/* ======================== Data & AI ======================== */}
      <section className="service-block" data-bg-color="light">
        <div className="service-grid inverse">
          <motion.div
            className="service-media"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.35 }}
          >
            <video
              src="/videos/dataai.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="media-img"
            />
          </motion.div>

          <motion.div
            className="service-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="service-title">Data &amp; AI</h2>

            <motion.ul
              className="service-list"
              variants={staggerList}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              <motion.li className="list-row hoverable" variants={listItem}>
                Data Lake BI
              </motion.li>
              <motion.li className="list-row hoverable" variants={listItem}>
                AI &amp; ML
              </motion.li>
            </motion.ul>

            <Link className="explore-link" href="/solutions/data-ai">
              Explore Data &amp; AI
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
