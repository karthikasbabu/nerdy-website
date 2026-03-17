"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Zap, ArrowUpRight } from "lucide-react";
import { WebGLShader } from "@/components/ui/web-gl-shader";
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    step: "01",
    title: "Discovery & Blueprinting",
    desc: "Synthesizing business objectives into a high-fidelity technical roadmap and architectural blueprint.",
    className: "bento-small",
    accent: "#FFD422"
  },
  {
    step: "02",
    title: "Intelligence & Market Research",
    desc: "Quantitative and qualitative analysis to identify competitive edges and user friction points. We transform data into a strategic advantage before the first line of code is written.",
    className: "bento-wide",
    accent: "#FFD422"
  },
  {
    step: "03",
    title: "Cognitive UI/UX Design",
    desc: "Engineering intuitive, high-performance interfaces that bridge the gap between human intent and digital execution.",
    className: "bento-small",
    accent: "#FFD422"
  },
  {
    isCenter: true,
    className: "bento-center",
  },
  {
    step: "04",
    title: "Full-Stack Implementation",
    desc: "Deploying robust, modular codebases using the latest distributed systems and cloud-native technologies.",
    className: "bento-small",
    accent: "#FFD422"
  },
  {
    step: "05",
    title: "Automated Protocol & QA",
    desc: "Continuous integration and rigorous stress-testing to ensure zero-latency and bulletproof security.",
    className: "bento-small",
    accent: "#FFD422"
  },
  {
    step: "06",
    title: "Post-Launch Evolution",
    desc: "Real-time performance instrumentation and iterative scaling. We monitor every pulse of your application to ensure it evolves dynamically with your growing user base.",
    className: "bento-wide",
    accent: "#FFD422"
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

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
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
    <div className="bento-number-wrapper" ref={numRef}>
      <span className="bento-step-num" style={{ color: accent }}>{number}</span>
    </div>
  );
};

const ProcessSection: React.FC = () => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section className="process-section" id="process">
      <div className="section-container">
        <div className="section-head mb-16">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-tag"
          >
            Workflow
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mt-4"
          >
            The Engineered <br /> 
            <span className="text-brand-gold">Pathway to Success</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-6 max-w-2xl text-lg leading-relaxed"
          >
            Our methodical approach transforms complex challenges into elegant, 
            high-performance digital solutions.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="process-bento-grid"
        >
          {steps.map((item, idx) => {
            if ('isCenter' in item) {
              return (
                <motion.div 
                  key="center-visual" 
                  variants={itemVariants}
                  className={`bento-card bento-center group relative overflow-hidden flex flex-col items-center justify-center p-0`}
                >
                  <div className="absolute inset-0 z-0">
                    <WebGLShader />
                  </div>
                  
                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-8 backdrop-blur-[2px]">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className="p-6 w-full max-w-md"
                    >
                      <h3 className="text-white text-5xl md:text-6xl font-extrabold tracking-tighter mb-4 leading-tight">
                        Innovation <br/> at Core
                      </h3>
                      <p className="text-white/60 text-sm md:text-base mb-8 max-w-[320px] mx-auto leading-relaxed">
                        Redefining boundaries through intelligent engineering and visionary design.
                      </p>
                      
                      <div className="flex items-center justify-center gap-2 mb-8">
                        <span className="relative flex h-2 w-2 items-center justify-center">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold opacity-75"></span>
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-gold"></span>
                        </span>
                        <p className="text-[10px] text-brand-gold font-bold tracking-[0.2em] uppercase">NERDIENCE CORE ACTIVE</p>
                      </div>

                      <div className="flex justify-center"> 
                        <LiquidButton className="text-white border-white/20 hover:scale-110 active:scale-95 transition-transform" size={'xl'}>
                          Explore More
                        </LiquidButton> 
                      </div> 
                    </motion.div>
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                className={`bento-card ${item.className}`}
              >
                <div className="bento-card-bg" />
                
                <div className="bento-content">
                  <div className="bento-header">
                    <AnimatedNumber number={item.step || ''} accent={item.accent || ''} />
                  </div>

                  <div className="bento-body">
                    <h3 className="bento-title-text transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="bento-description">
                      {item.desc}
                    </p>
                  </div>

                  <div className="bento-footer">
                    <div className="flex justify-end items-center mt-4">
                      <ArrowUpRight className="w-4 h-4 text-gray-600" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;
