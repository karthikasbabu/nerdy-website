"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    step: "01",
    title: "Web Engineering",
    desc: "Next-generation web applications built with high-performance frameworks for massive scale and reliability.",
    accent: "#FFD422" // Brand Gold
  },
  {
    step: "02",
    title: "Mobile Architecture",
    desc: "Seamless, native-grade mobile experiences engineered for the modern digital-first consumer.",
    accent: "#FFD422" // Brand Gold
  },
  {
    step: "03",
    title: "AI & Neural Systems",
    desc: "Integrating intelligent automation and predictive machine learning models into your core business workflow.",
    accent: "#FFD422" // Brand Gold
  },
  {
    step: "04",
    title: "Cloud Infrastructure",
    desc: "Elastic, distributed cloud environments architected for maximum uptime and bulletproof security protocols.",
    accent: "#FFD422" // Brand Gold
  },
  {
    step: "05",
    title: "Data Intelligence",
    desc: "Transforming raw data streams into actionable insights through advanced analytics and visualization.",
    accent: "#FFD422" // Brand Gold
  },
  {
    step: "06",
    title: "Cyber Security",
    desc: "Implementing advanced zero-trust architectures and continuous threat monitoring to protect your digital perimeter.",
    accent: "#FFD422" // Brand Gold
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const AnimatedNumber = ({ number, accent }: { number: string; accent: string }) => {
  const numRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (numRef.current) {
      gsap.fromTo(numRef.current, 
        { 
          y: 40, 
          opacity: 0,
          scale: 0.5,
          rotateX: -90
        },
        { 
          y: 0, 
          opacity: 1,
          scale: 1,
          rotateX: 0,
          duration: 1.2,
          ease: "elastic.out(1, 0.75)",
          scrollTrigger: {
            trigger: numRef.current,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );
    }
  }, []);

  return (
    <div className="service-number-wrapper" ref={numRef}>
      <span className="service-step-num" style={{ color: accent }}>{number}</span>
    </div>
  );
};

const ServicesSection: React.FC = () => {
  return (
    <section className="bg-black" id="services">
      <div className="section-container">
        <div className="section-head max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-tag"
          >
            Specializations
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mt-4"
          >
            Advanced Capabilities for the <br /> 
            <span className="text-brand-gold">Modern Digital Enterprise</span>
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="services-grid"
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx} 
              variants={cardVariants}
              className="service-card"
            >
              {/* Soft Branding Glow */}
              <div className="absolute inset-0 opacity-10 pointer-events-none z-0" 
                   style={{ background: `radial-gradient(circle at top right, ${service.accent}20, transparent 70%)` }} />
              
              <div className="mb-6 h-16 flex items-end">
                <AnimatedNumber number={service.step} accent={service.accent} />
              </div>
              
              <h3 className="service-title">
                {service.title}
              </h3>
              
              <p className="service-desc">
                {service.desc}
              </p>

              <div className="service-card-action" style={{ color: service.accent }}>
                <span className="text-[10px] font-bold tracking-[0.2em]">Service Specification</span>
                <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
