import Head from "next/head";
import Navbar from '../../Navbar';
import Footer from '../../Footer';


import DataHeroSection from "./DataHeroSection";
import WhatWeOffer from "./WhatWeOffer";
import CoreServices from './CoreServices';
import CTA from "./CTA";
import ScrollButton from "@/app/ScrollButton";
import WhatsAppButton from "../whatsapp";

export default function DataAIPage() {
  return (
    <>
      <Head>
        <title>Data & AI | Nerdience</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="page-container">
        {/* Navbar */}
        <Navbar transparent={true} />

        {/* Main Page Content */}
        <main className="content-wrapper">
          <DataHeroSection />
          <WhatWeOffer />
          <CoreServices />
          <CTA />
          <WhatsAppButton />
          <ScrollButton/>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
