

import React from "react";
import Head from 'next/head';
import HeroSection from './components/home/HeroSection';
import NavigationGrid from './components/home/NavigationGrid';
import ComingSoonPage from "./comingsoon/page";
// import '../styles/globals.css';
import Footer from './components/home/Footer';



export default function HomePage() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Home Page</title>
      </Head>
      <ComingSoonPage />

      {/* <div className="page-container">
        <div className="content-wrapper">
          <ComingSoonPage />
          <NavigationGrid />
          
        
        </div>
        <Footer />
      </div> */}
    </>
  );
}
