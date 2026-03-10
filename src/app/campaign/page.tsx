"use client";

import Image from "next/image";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Link from "next/link";
import ContactPopup from "@/components/ContactPopup";

const accordionItems = [
  {
    title: "Manage your cloud costs through intelligent orchestration",
    content:
      "Workloads scale automatically based on usage, eliminating idle resources and reducing operational overhead without affecting performance.  ",
  },
  {
    title: "Automate testing across every build and release",
    content:
      "Regression and integration tests run as part of the pipeline, flagging issues early and keeping releases stable. ",
  },
  {
    title: "Developer-friendly environments built for speed and autonomy",
    content:
      "Your team works in standardised self-service environments that let them build, test, and deploy without waiting on ops.",
  },
  {
    title: "Improved delivery timelines with integrated developer tooling",
    content:
      "Integrated CI/CD pipelines, monitoring, and version control systems give teams everything they need to release, observe, and recover independently. ",
  },
  {
    title: "Build a platform that adapts & keeps up with fast-paced business decisions",
    content:
      "Infrastructure adapts and evolves with each release, supporting rapid iteration, consistent uptime and growth without rework.",
  },
];

const services = [
  {
    title: "Cloud migration & Re-architecture",
    desc: "Workloads are migrated and re-architected for performance, reliability, and resilience. We eliminate configuration sprawl, standardise environments, and prepare systems for future scale."
  },
  {
    title: "Operational Management: Monitoring & Security",
    desc: "Continuous monitoring, security enforcement, and cost control are built into operations. You gain consistent visibility across workloads and defined ownership."
  },
  {
    title: "Observability and Incident Readiness",
    desc: "Unified visibility across infrastructure, applications, and pipeline layers. Incidents are flagged early, and protocols are defined for RCAs and recovery."
  },
  {
    title: "Governance & compliance Integration",
    desc: "Compliance and access control aren’t external checklists. Policies, standards, and audit requirements are enforced automatically through configuration and version control."
  },
  {
    title: "Ongoing support & SLA-backed Operations",
    desc: "Operational stability is reviewed continuously. You get versioned documentation, predictable release cycles, and SLA-backed response for continuity."
  },
  {
    title: "Platform engineering",
    desc: "Internal Developer Platform built for scale across teams. Golden Paths, unified tooling, standardised CI/CD workflows, and self-service dev portals for engineering teams."
  },
];

export default function CloudPlatformPage() {
  const [showPopup, setShowPopup] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="page-container">
        
 
    <div className="bg-black text-white">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        {/* Earth Background */}
        <div className="absolute inset-0 min-h-screen w-full">
          <Image
            src="/images/earth-top.jpg"  // place your earth image in public
            alt="Earth"
            fill
            priority
            className="object-cover object-top opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/2 to-black" /> 
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 px-6 pt-32 pb-20">

          {/* Pills */}
         <div className="flex flex-wrap gap-3  px-6 py-6
  rounded-full
  text-xs
  tracking-[0.18em]
  uppercase
  text-white/90">

  {["LEGACY SYSTEMS", "UNIFIED PLATFORM", "MEASURABLE PERFORMANCE"].map(
    (item, i) => (
      <div
        key={i}
        className="
          flex items-center gap-3
          px-6 py-3
          rounded-full
          text-xs
          tracking-[0.25em]
          uppercase
          text-white/90
          bg-white/5
          backdrop-blur-md
          border border-white/15
          shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]
        "
      >
        {/* Left Dot */}
        <span className="w-2 h-2 bg-white rounded-full opacity-80"></span>

        {item}
      </div>
    )
  )}

</div>

          {/* Heading + Button Inline */}
<div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-12 lg:px-2">

  <h1 className="  text-3xl
  sm:text-4xl
  md:text-5xl
  lg:text-6xl
  xl:text-7xl
  font-bold
  leading-[1.1]
  max-w-4xl
">

    <span className="block">
      Are you ready to take
    </span>

    <span className="block">
      your cloud platform to the
    </span>

    {/* Last Line + Button */}
  <div className="mt-2 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
  <span>next level?</span>

  <button
    onClick={() => setShowPopup(true)}
    className="
      inline-flex
      items-center
      gap-2
      bg-yellow-400
      text-black
      px-6
      py-3
      rounded-full
      font-semibold
      text-sm md:text-base
      whitespace-nowrap
      hover:scale-105
      transition
    "
  >
    Take your assessment test
    <ArrowUpRight size={16} />
  </button>
</div>

  </h1>

</div>
        </div>
      </section>

      {/* ================= ACCORDION SECTION ================= */}

      <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 md:px-12 py-2 sm:py-24 md:py-28">

  {/* Title */}
  <h2 className="text-center text-2xl md:text-3xl font-medium mb-20">
    What do businesses gain from scalable <br />
    cloud transformation?
  </h2>

 <div className="border-t border-white/0">

  {accordionItems.map((item, index) => {
    const isThickDivider = index === 2; // After item 03

    return (
      <div
        key={index}
        className={`
          border-b
          ${isThickDivider ? "border-white/100" : "border-white/60"}
        `}
      >

        <button
          onClick={() => setOpen(open === index ? null : index)}
          className="w-full flex justify-between items-center py-10 text-left group"
        >
          <div className="flex items-center gap-8">
            <span className="text-xs tracking-widest text-white/30 w-8">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="text-lg md:text-xl font-light text-white/90">
  {item.title}
</span>
          </div>

          <ChevronDown
            size={16}
            className={`text-white/50 transition-transform duration-300 ${
              open === index ? "rotate-180" : ""
            }`}
          />
        </button>

        {open === index && (
  <div className="pb-10 pl-16 pr-10 text-white/50 text-base leading-relaxed">
    {item.content}
  </div>
)}

      </div>
    );
  })}

</div>

</section>
 <section className="bg-black text-white px-6 sm:px-8 md:px-12 py-24 sm:py-28 md:py-36">
  <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 text-center">

    {/* Top Line */}
    <h3 className="text-lg sm:text-xl md:text-2xl text-white mb-10 sm:mb-14 max-w-3xl mx-auto">
      Being on the cloud isn&apos;t the same as being engineered for it.
    </h3>

    {/* Animated Paragraph */}
    {(() => {
      const text = `Are your cloud costs growing faster than your workloads? 
Are workloads scaling proportionally, or just using more resources? 
Does scaling still require manual fixes or approvals every time traffic spikes? 
Are security and compliance pipelines versioned, or still handled manually before release?`;

      return (
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium leading-[1.4] max-w-4xl mx-auto"
        >
          {text.split("").map((char, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: {
                  color: "rgba(255,255,255,0.15)",
                  y: 6,
                  opacity: 0.4,
                },
                visible: {
                  color: "rgba(255,255,255,1)",
                  y: 0,
                  opacity: 1,
                  transition: {
                    delay: index * 0.02,
                    duration: 0.3,
                    ease: "easeOut",
                  },
                },
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.p>
      );
    })()}

    {/* Bottom Content */}
    <div className="mt-20 sm:mt-24 md:mt-28">

      <h3 className="text-3xl md:text-4xl font-medium leading-tight max-w-4xl mx-auto">
        If you answered yes to most of the questions, then your platform is not built to scale —{" "}
        <span className="text-yellow-400">yet.</span>
      </h3>

      <p className="text-lg text-white/70 mt-6 sm:mt-8 max-w-2xl mx-auto">
        Inconsistent delivery pipelines slowing you down?
      </p>

      {/* Button */}
      <div className="mt-6 sm:mt-8 flex justify-center">
        <button
  onClick={() => setShowPopup(true)}
            className="
              border-2 border-yellow-400
              text-white
              px-5 sm:px-6 md:px-8
              py-2.5 sm:py-3 md:py-4
              rounded-full
              inline-flex items-center justify-center
              gap-2 sm:gap-3
              text-xs sm:text-sm md:text-base
              tracking-wide sm:tracking-widest
              hover:bg-yellow-400 hover:text-black
              transition duration-300
            "
          >
            <span className="whitespace-normal sm:whitespace-nowrap">
              Schedule Your Complimentary Platform Assessment
            </span>
            <ArrowUpRight size={16} />
          </button>
 
      </div>

    </div>
  </div>
</section>

<section className="bg-black text-white py-10 px-4 sm:px-6 md:px-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-14 ml-8">
          Service offerings
        </h2>

        {/* Grid */}
<div
  className="
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-3
    gap-12
    md:gap-14
    lg:gap-16
    items-stretch
  "
>
  {services.map((service, index) => (
    <div key={index} className="p-4 sm:p-6 md:p-9">
      <motion.div
  whileHover={{ y: -6 }}
  transition={{ duration: 0.3 }}
  className="
    border border-yellow-400
    rounded-2xl
    p-12
    bg-black
    flex flex-col
    h-full
  "
>
        {/* Top Icon */}
        <div className="mb-6 sm:mb-8">
          <Image
            src="/images/star.svg"
            alt="icon"
            width={32}
            height={32}
          />
        </div>

        {/* Push Text Down */}
        <div className="mt-12 sm:mt-16 md:mt-20 flex flex-col justify-end flex-1">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 leading-snug">
            {service.title}
          </h3>

          <p className="text-gray-300 text-sm sm:text-[15px] leading-relaxed">
            {service.desc}
          </p>
        </div>
      </motion.div>
    </div>
  ))}
</div>
      </div>
    </section>


<section className="bg-black text-white px-4 sm:px-6 py-20 sm:py-24 md:py-28">
  <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16">

    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 mb-12 sm:mb-16">
      <h2 className="text-2xl font-semibold ml-8">
        Insights & Case Studies
      </h2>

      <div className="flex gap-6">
        <button
          className="
            w-14 sm:w-16
            h-9 sm:h-10
            rounded-full
            bg-[#1c1c1c]
            flex items-center justify-center
            hover:bg-[#252525]
            transition
          "
        >
          <ChevronLeft size={24} className="sm:w-[28px] text-yellow-400 stroke-[3]" />
        </button>

        <button
          className="
            w-14 sm:w-16
            h-9 sm:h-10
            rounded-full
            bg-[#1c1c1c]
            flex items-center justify-center
            hover:bg-[#252525]
            transition
          "
        >
          <ChevronRight size={24} className="sm:w-[28px] text-yellow-400 stroke-[3]" />
        </button>
      </div>
    </div>

    {/* Cards */}
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 sm:gap-y-14 gap-x-6 sm:gap-x-10 lg:gap-x-8">
      {[1, 2, 3].map((_, i) => (
       <div key={i} className="px-2 sm:px-8 lg:px-10 py-2 sm:py-10 lg:py-0">
          <div className="border border-yellow-400 rounded-2xl overflow-hidden bg-black flex flex-col h-full min-h-[420px] sm:min-h-[480px] lg:min-h-[520px]">
            
            {/* Image */}
            <div className="h-48 sm:h-52 lg:h-56 relative">
              <Image
                src="/images/insights&casestudy.jpg"
                alt="Case study"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 flex flex-col flex-1">
              <h4 className="text-lg font-semibold mb-4">
                FinTech
              </h4>

              <div className="mb-6">
                <span className="inline-block text-[10px] tracking-[0.3em] uppercase bg-white/10 border border-white/20 rounded-full px-4 py-2">
                  ● Cloud Optimization
                </span>
              </div>

              <h3 className="text-lg font-semibold leading-snug mb-5">
                Reduced Cloud Spend by 32% While Improving Deployment Speed
              </h3>

              <p className="text-white/60 text-sm leading-relaxed mb-8">
                We re-architected a fragmented cloud environment into a unified,
                automated platform — eliminating redundant resources and optimizing compute allocation.
              </p>

              <div className="mt-auto">
                <button className="border border-yellow-400 text-white text-sm px-6 py-2 rounded-full flex items-center gap-2 hover:bg-yellow-400 hover:text-black transition">
                  Read more
                </button>
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>

    {/* Dots */}
    <div className="flex justify-center gap-3 mt-10 sm:mt-12">
      <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
      <span className="w-2 h-2 bg-yellow-400/40 rounded-full"></span>
      <span className="w-2 h-2 bg-yellow-400/40 rounded-full"></span>
    </div>

  </div>
</section>


<section className="bg-black text-white px-4 sm:px-6 md:px-8 py-12 sm:py-24 md:py-12 lg:py-32">
  <div className="max-w-3xl mx-auto text-center">

    {/* Heading */}
    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-semibold leading-tight">
      Ready to Transform Your Cloud Infrastructure?
    </h2>

    {/* Subtext */}
    <p className="text-white/60 mt-5 sm:mt-6 text-sm sm:text-base md:text-lg leading-relaxed">
      Let’s discuss how we can optimize your cloud platform for scale,
      performance, and cost efficiency.
    </p>

    {/* Button */}
    <div className="mt-8 sm:mt-10 flex justify-center">
  <button
  onClick={() => setShowPopup(true)}
        className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold text-sm sm:text-base hover:scale-105 transition"
      >
        Book Your Free Consultation
        <ArrowUpRight size={18} />
      </button>
    </div>

  </div>
</section>
   </div>
  
    <ContactPopup
  isOpen={showPopup}
  onClose={() => setShowPopup(false)}
/>
    </div>
  );
}