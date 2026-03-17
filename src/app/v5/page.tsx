import React from "react";
import Head from 'next/head';
import '../../styles/globals.css';
import Footer from '../Footer';
import HeroSection from "../home-v5/HeroSection";
import ProcessSection from "../home-v5/ProcessSection";
import ServicesSection from "../home-v5/ServicesSection";
import TrustSection from "../home-v5/TrustSection";
import LatestSection from "../home-v5/LatestSection";
import CTASection from "../home-v5/CTASection";
import ParticleSandbox from "../home-v5/ParticleSandbox";
import '../../styles/home_sections.css';

export default function HomeV5Page() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nerdience | Home v5</title>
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