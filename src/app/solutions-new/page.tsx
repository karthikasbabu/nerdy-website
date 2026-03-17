"use client";
import React from "react";
import { PremiumGeneralPage, ContentBlock } from "@/components/PremiumSubPage";
import Link from "next/link";
import "@/styles/premium-common.css";
import "@/styles/home_sections.css";

// Images
import cloudImg from "@/images/cloud1.jpg";
import dataImg from "@/images/data1.jpg";

// For images in the public folder, we use string paths
const digitalImg = "/images/digi1.jpg";

const solutionsData = [
  {
    title: "Cloud Platforms & Managed Services",
    items: ["X OPS", "X Cloud", "Managed Infrastructure", "Cloud Architecture"],
    image: cloudImg,
    link: "/solutions/cloud-platforms",
    linkLabel: "Explore Cloud Platform & Managed Services",
    isInverse: true
  },
  {
    title: "Digital Products & Experience",
    items: [
      "Consulting Services",
      "Web & Mobile Apps",
      "CMS & Automations",
      "Ecommerce Solutions",
      "Platform Engineering",
      "Modernization Strategies"
    ],
    image: digitalImg,
    link: "/solutions/digital-products",
    linkLabel: "Explore Digital Products",
    isInverse: false
  },
  {
    title: "Data Intelligence & AI",
    items: ["Data Lake BI", "Generative AI & ML", "Predictive Analytics", "Data Governance"],
    image: dataImg,
    link: "/solutions/data-ai",
    linkLabel: "Explore Data & AI",
    isInverse: true
  }
];

export default function SolutionsNewPage() {
  return (
    <PremiumGeneralPage
      label="OUR EXPERTISE"
      title={
        <>
          Your Vision. <br />
          <span className="text-outline-gold">Our Innovation.</span>
        </>
      }
      description="We design, develop, and deliver custom, end-to-end tech solutions specifically crafted to meet the diverse needs of startups and enterprises."
    >
      {solutionsData.map((solution, index) => (
        <ContentBlock 
          key={index}
          {...solution}
        />
      ))}

      {/* Final CTA Section */}
      <section className="cta-section">
        <h2 className="cta-title">
          Ready to <br /> <span className="text-black">Resonate?</span>
        </h2>
        
        <div className="flex justify-center">
          <Link href="/contactus" className="cta-btn">
            Start Your Project
          </Link>
        </div>
      </section>

      <style jsx global>{`
        .font-display { font-family: var(--font-display), 'Space Grotesk', sans-serif; }
      `}</style>
    </PremiumGeneralPage>
  );
}
