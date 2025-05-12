"use client";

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
      
    </div>
  );
}
