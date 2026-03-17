"use client";
import React, { ReactNode, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronUp } from "lucide-react";
import Navbar from "@/app/Navbar";
import Footer from "@/app/Footer";

/* ── Content Block Component (Alternating Design) ── */
interface ContentBlockProps {
  title: string;
  items: string[];
  image: string | StaticImageData;
  link: string;
  linkLabel: string;
  isInverse?: boolean;
}

export const ContentBlock: React.FC<ContentBlockProps> = ({
  title,
  items,
  image,
  link,
  linkLabel,
  isInverse = false,
}) => {
  return (
    <section className="block-section" data-bg-color="dark">
      <div className={`block-container ${isInverse ? "inverse" : ""}`}>
        {/* Image Column */}
        <motion.div 
          className="block-image-wrapper"
          initial={{ opacity: 0, x: isInverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="block-image-glow" />
          <div className="block-image-inner">
            <Image 
              src={image} 
              alt={title} 
              fill 
              className="object-cover"
              sizes="(max-width: 992px) 100vw, 50vw"
            />
          </div>
        </motion.div>

        {/* Text Column */}
        <motion.div 
          className="block-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="block-title">
            {title.split(' & ').map((part, i) => (
              <span key={i}>
                {i > 0 && <span className="text-outline-gold"> & </span>}
                {part}
              </span>
            ))}
          </h2>
          
          <ul className="block-list">
            {items.map((item, idx) => (
              <motion.li 
                key={idx} 
                className="block-list-item"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + (idx * 0.05) }}
              >
                {item}
                <span className="arrow"><ArrowRight size={18} /></span>
              </motion.li>
            ))}
          </ul>

          <Link href={link} className="block-cta group">
            <span>{linkLabel}</span>
            <ArrowRight size={20} className="transform transition-transform group-hover:translate-x-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

/* ── Common Page Features (WhatsApp/Scroll) ── */
const CommonFeatures = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScroll(window.scrollY > 500);
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-10 right-10 z-[1000] p-4 bg-gold rounded-full text-black shadow-lg hover:scale-110 transition-transform"
          >
            <ChevronUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
      
      {/* WhatsApp Link - simplified version of the user's logic */}
      <Link 
        href="https://wa.me/917736774080"
        target="_blank"
        className="fixed bottom-28 right-8 z-[1000] hover:scale-110 transition-transform"
      >
        <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl">
           <svg viewBox="0 0 24 24" width="32" height="32" fill="white">
             <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
           </svg>
        </div>
      </Link>

      <style jsx>{`
        .bg-gold { background-color: #FFD422; }
      `}</style>
    </>
  );
};

/* ── Premium General Page Template ── */
interface PremiumGeneralPageProps {
  label: string;
  title: ReactNode;
  description: string;
  children: ReactNode;
}

export const PremiumGeneralPage: React.FC<PremiumGeneralPageProps> = ({
  label,
  title,
  description,
  children,
}) => {
  return (
    <div className="premium-page-container">
      <Navbar transparent={true} />
      
      {/* Hero */}
      <section className="premium-hero">
        {/* Cinematic Background Elements */}
        <div className="hero-visual-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-grid-bg" />
        </div>

        <div className="premium-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="premium-hero-label">{label}</span>
          </motion.div>
          
          <motion.h1 
            className="premium-hero-title"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            {title}
          </motion.h1>

          <motion.p 
            className="premium-hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {description}
          </motion.p>
        </div>
      </section>

      {/* Main Blocks */}
      <main>
        {children}
      </main>

      <CommonFeatures />
      <Footer />
    </div>
  );
};
