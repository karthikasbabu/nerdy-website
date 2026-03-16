import React from "react";
import Head from 'next/head';
import '../../styles/globals.css';
import Footer from '../Footer';
import HeroSection from "../home-v6/HeroSection";
import ProcessSection from "../home-v6/ProcessSection";
import ServicesSection from "../home-v6/ServicesSection";
import TrustSection from "../home-v6/TrustSection";
import LatestSection from "../home-v6/LatestSection";
import CTASection from "../home-v6/CTASection";
import ParticleSandbox from "../home-v6/ParticleSandbox";
import '../../styles/home_sections.css';

export default function HomeV6Page() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nerdience | Home v6</title>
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