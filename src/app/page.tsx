

import React from "react";
import Head from 'next/head';
import HeroSection from './components/home/HeroSection';
import NavigationGrid from './components/home/NavigationGrid';
import '../styles/globals.css';
import Footer from './components/home/Footer';
import './components/Footer.module.css';




export default function HomePage() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Home Page</title>
      </Head>
      <div className="page-container">
        <div className="content-wrapper">
          <HeroSection />
          <NavigationGrid />
          
        
        </div>
        <Footer />
      </div>
    </>
  );
}
