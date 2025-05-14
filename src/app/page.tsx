
<!-- "use client";

import React from "react";
import Contact from "./components/Contact"; // adjust the path if needed
import Navbar from "./components/Navbar";
import Locations from "./components/Locations";
import Join from "./components/join";
import Impact from "./components/Impact";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-none max-md:max-w-[991px] max-sm:max-w-screen-sm font-poppins">
       <Navbar/>
      <Contact />
      <Locations/>
      <Join/>
      <Impact/>
      <Footer/>
      
    </div> -->
import React from "react";
import Head from 'next/head';
import HeroSection from './components/home/HeroSection';
import NavigationGrid from './components/home/NavigationGrid';
import '../styles/global.css';
import Footer from './components/home/Footer';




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
