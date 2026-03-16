"use client";
import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import { WebGLShader } from "./ui/web-gl-shader";
import "../styles/general-page.css";

interface GeneralPageTemplateProps {
  title: string;
  subtitle: string;
  description: string;
  children: ReactNode;
}

const GeneralPageTemplate: React.FC<GeneralPageTemplateProps> = ({
  title,
  subtitle,
  description,
  children,
}) => {
  return (
    <div className="general-page-container">
      {/* Hero Section */}
      <section className="general-hero">
        <div className="shader-background">
          <WebGLShader />
        </div>
        <div className="hero-content">
          <motion.h2 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {subtitle}
          </motion.h2>
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {title}
          </motion.h1>
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {description}
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <main className="general-content">
        {children}
      </main>
    </div>
  );
};

export default GeneralPageTemplate;
