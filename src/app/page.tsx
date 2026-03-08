

import React from "react";
import Head from 'next/head';
import '../styles/globals.css';
import Footer from './Footer';
import HeroSection from "./home/HeroSection";
import ProcessSection from "./home/ProcessSection";
import ServicesSection from "./home/ServicesSection";
import TrustSection from "./home/TrustSection";
import LatestSection from "./home/LatestSection";
import CTASection from "./home/CTASection";
import ParticleSandbox from "./home/ParticleSandbox";
import '../styles/home_sections.css';

export default function HomePage() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nerdience | Engineering Distinction</title>
      </Head>
      <div className="page-container">
        <div className="content-wrapper">
          <HeroSection />
          <ProcessSection />
          <ServicesSection />
          <TrustSection />
          <LatestSection />
          <CTASection />
        </div>
        <ParticleSandbox />
        <Footer />
      </div>
    </>
  );
}
