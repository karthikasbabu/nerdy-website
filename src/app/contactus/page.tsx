"use client";

import React from "react";
import Contact from "../components/contactus/Contact"; // adjust the path if needed
import Navbar from "../Navbar";
import Locations from "../components/contactus/Locations";
import Footer from "../Footer";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-none max-md:max-w-[991px] max-sm:max-w-screen-sm font-poppins">
       <Navbar/>
      <Contact />
      <Locations/>
      <Footer/>
    </div>
  );
}