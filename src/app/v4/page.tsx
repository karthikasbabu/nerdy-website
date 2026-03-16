import React from "react";
import Head from 'next/head';
import '../../styles/globals.css';
import Footer from '../Footer';
import HeroSection from "../home-v4/HeroSection";
import ProcessSection from "../home-v4/ProcessSection";
import ServicesSection from "../home-v4/ServicesSection";
import TrustSection from "../home-v4/TrustSection";
import LatestSection from "../home-v4/LatestSection";
import CTASection from "../home-v4/CTASection";
import ParticleSandbox from "../home-v4/ParticleSandbox";
import '../../styles/home_sections.css';

export default function HomeV4Page() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nerdience | Home v4</title>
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