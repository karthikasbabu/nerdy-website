import React from "react";
import Head from 'next/head';
import '../../styles/globals.css';
import Footer from '../Footer';
import HeroSection from "../home-v3/HeroSection";
import ProcessSection from "../home-v3/ProcessSection";
import ServicesSection from "../home-v3/ServicesSection";
import TrustSection from "../home-v3/TrustSection";
import LatestSection from "../home-v3/LatestSection";
import CTASection from "../home-v3/CTASection";
import ParticleSandbox from "../home-v3/ParticleSandbox";
import '../../styles/home_sections.css';

export default function HomeV3Page() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nerdience | Home v3</title>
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