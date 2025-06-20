

import React from "react";
import Head from 'next/head';
import '../styles/globals.css';
import Footer from './Footer';
import HeroSection from "./home/HeroSection";
import NavigationGrid from "./home/NavigationGrid";






export default function HomePage() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Home Page</title>
      </Head>
      <div className="page-container">
        <div className="content-wrapper">
          <HeroSection/>
          <NavigationGrid />
          
        
        </div>
        <Footer />
   
      </div>
    </>
  );
}
