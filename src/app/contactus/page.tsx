"use client";

import React from "react";
import Contact from "./Contact"; // adjust the path if needed
import Navbar from "./Navbar";
import Locations from "./Locations";
import Footer from "../components/home/Footer";


export default function ContactPage() {
  return (
    <div className="mx-auto max-w-none max-md:max-w-[991px] max-sm:max-w-screen-sm font-poppins">
       <Navbar/>
      <Contact />
      <Locations/>
      <Footer/>
    </div>
  );
}
