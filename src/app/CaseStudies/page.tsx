"use client";
import React from "react";
import Head from "next/head";
import Navbar from "../Navbar";
import Footer from "../Footer";
import CaseStudiesMain from "./MainPage";
import ScrollButton from "../ScrollButton";

export default function CaseStudies() {
  return (
    <>
      <Head>
        <title>Case Studies | Nerdience</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="page-container">
        <Navbar />
        <main className="content-wrapper">
          <CaseStudiesMain />
          <ScrollButton />
        </main>
        <Footer />
      </div>
    </>
  );
}
