import React from "react";
import Head from 'next/head';
import '../../styles/globals.css';
import Footer from '../Footer';
import HeroSection from "../home-v1/HeroSection";
import ProcessSection from "../home-v1/ProcessSection";
import ServicesSection from "../home-v1/ServicesSection";
import TrustSection from "../home-v1/TrustSection";
import LatestSection from "../home-v1/LatestSection";
import CTASection from "../home-v1/CTASection";
import ParticleSandbox from "../home-v1/ParticleSandbox";
import '../../styles/home_sections.css';

export default function HomeV1Page() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nerdience | Home v1</title>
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