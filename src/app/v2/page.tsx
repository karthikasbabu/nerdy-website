import React from "react";
import Head from 'next/head';
import '../../styles/globals.css';
import Footer from '../Footer';
import HeroSection from "../home-v2/HeroSection";
import ProcessSection from "../home-v2/ProcessSection";
import ServicesSection from "../home-v2/ServicesSection";
import TrustSection from "../home-v2/TrustSection";
import LatestSection from "../home-v2/LatestSection";
import CTASection from "../home-v2/CTASection";
import ParticleSandbox from "../home-v2/ParticleSandbox";
import '../../styles/home_sections.css';

export default function HomeV2Page() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nerdience | Home v2</title>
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