"use client";
import React from "react";
import GeneralPageTemplate from "@/components/GeneralPageTemplate";
import Navbar from "@/app/Navbar";
import Footer from "@/app/Footer";
import { Cloud, ArrowRight, Monitor, Database, Layers, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import "@/styles/home_sections.css";

const solutions = [
  {
    title: "Cloud Platforms",
    subtitle: "Scalable Infrastructure",
    description: "Modernize your operations with robust cloud ecosystems designed for growth.",
    icon: <Cloud size={32} />,
    features: ["X OPS", "X Cloud", "Managed Services", "Infrastructure as Code"],
    link: "/solutions/cloud-platforms"
  },
  {
    title: "Digital Products",
    subtitle: "Full-Stack Innovation",
    description: "End-to-end development of bespoke applications that resonate with users.",
    icon: <Monitor size={32} />,
    features: ["Web & Mobile Apps", "Platform Engineering", "CMS & Automations", "Application Modernization"],
    link: "/solutions/digital-products"
  },
  {
    title: "Data & AI",
    subtitle: "Intelligence Driven",
    description: "Transform raw data into strategic insights with advanced AI/ML solutions.",
    icon: <Database size={32} />,
    features: ["Data Lake BI", "AI & ML", "Predictive Analytics", "Data Strategy"],
    link: "/solutions/data-ai"
  }
];

export default function SolutionsGridPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar transparent={true} />
      
      <GeneralPageTemplate
        title="Solutions for a Digital Future"
        subtitle="Our Expertise"
        description="We design, develop, and deliver custom, end-to-end tech solutions specifically crafted to meet the diverse needs of startups and enterprises."
      >
        <div className="solutions-grid">
          {solutions.map((solution, index) => (
            <motion.div 
              key={solution.title}
              className="solution-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="solution-card-icon">
                {solution.icon}
              </div>
              <h3 className="solution-card-title">{solution.title}</h3>
              <p className="text-gray-400 mb-6 font-poppins">{solution.description}</p>
              
              <ul className="solution-card-list">
                {solution.features.map((feature) => (
                  <li key={feature} className="solution-card-list-item">
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link href={solution.link} className="solution-card-link group">
                <span>Explore Solutions</span>
                <ArrowRight size={18} className="transform transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Success Metrics / Impact Section */}
        <section className="mt-40 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Successful Projects", value: "200+" },
              { label: "Client Satisfaction", value: "98%" },
              { label: "Team Experts", value: "50+" },
              { label: "Global Reach", value: "12+" }
            ].map((stat, i) => (
              <div key={i} className="text-center p-8 rounded-3xl bg-white/5 border border-white/10">
                <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">{stat.value}</div>
                <div className="text-sm uppercase tracking-widest text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Improvised Tech Stack Section - Brand Color Matched */}
        <section className="mt-40 px-6 relative">
          {/* Brand Gold Background Glow Orbs */}
          <div 
            className="absolute top-0 right-[10%] w-[300px] h-[300px] rounded-full blur-[120px] pointer-events-none opacity-[0.07]"
            style={{ background: 'radial-gradient(circle, #FFD422 0%, transparent 70%)' }}
          />
          <div 
            className="absolute bottom-[-100px] left-[5%] w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-[0.05]"
            style={{ background: 'radial-gradient(circle, #F2AE02 0%, transparent 70%)' }}
          />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="space-y-32">
              {[
                {
                  category: "Frontend",
                  techs: ["React", "Next.js", "Vue.js", "Angular", "Tailwind CSS", "TypeScript", "Svelte", "Nuxt.js"]
                },
                {
                  category: "Backend",
                  techs: ["Node.js", "Python", "Java", "Go", "NestJS", "Django", "Express", "FastAPI", "Spring Boot"]
                },
                {
                  category: "Infrastructure & Tools",
                  techs: ["AWS", "Google Cloud", "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "Redis", "GraphQL", "Jenkins", "Terraform"]
                }
              ].map((group, i) => (
                <div key={i} className="flex flex-col">
                  {/* Header with Brand Gold Bar */}
                  <div className="flex items-center mb-10">
                    <div className="w-1.5 h-7 bg-[#FFD422] rounded-full mr-4 shadow-[0_0_15px_rgba(255,212,34,0.4)]" />
                    <h3 className="text-3xl font-bold text-white tracking-tight font-display">{group.category}</h3>
                  </div>
                  
                  {/* Technical Items - Pill Grid */}
                  <div className="flex flex-wrap gap-4">
                    {group.techs.map(tech => (
                      <div 
                        key={tech} 
                        className="min-w-[170px] h-[52px] flex items-center justify-center px-8 rounded-xl bg-[#080808]/40 border border-white/5 hover:border-[#FFD422]/40 hover:bg-white/[0.02] transition-all duration-300 group cursor-default backdrop-filter backdrop-blur-sm"
                      >
                        <span className="text-[15px] font-semibold text-gray-300 group-hover:text-white transition-colors">
                          {tech}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials / Wall of Love */}
        <section className="mt-40 px-6">
          <div className="max-w-6xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Trusted by Visionaries</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Hear what our partners have to say about our collaborative journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { author: "Sarah Jenkins", role: "CTO, CloudScale", text: "The team's ability to translate complex cloud requirements into a scalable architecture was impressive." },
              { author: "Michael Chen", role: "Founder, FintechX", text: "Exceptional attention to detail and a true partner in our product's development phase." },
              { author: "Elena Rodriguez", role: "Director, DataPulse", text: "Their AI data strategies gave us a competitive edge we didn't think was possible in our niche." }
            ].map((t, i) => (
              <div key={i} className="p-10 rounded-[40px] bg-white/5 border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 text-gold opacity-20 text-6xl font-serif">&quot;</div>
                <p className="text-lg text-gray-300 italic mb-8 relative z-10">{t.text}</p>
                <div>
                  <div className="font-bold text-white">{t.author}</div>
                  <div className="text-sm text-gold">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Extra Section: Process or Why Us */}
        <section className="mt-40 px-6 py-20 bg-gradient-to-b from-transparent to-[#0a0a0a] rounded-t-[100px] border-t border-white/5">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-futura font-bold mb-12">How We Deliver Excellence</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center text-gold mb-6">
                  <Zap />
                </div>
                <h4 className="text-xl font-bold mb-4">Rapid Innovation</h4>
                <p className="text-gray-400">Our agile approach ensures fast turnaround without compromising on quality or performance.</p>
              </div>
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center text-gold mb-6">
                  <Layers />
                </div>
                <h4 className="text-xl font-bold mb-4">Scalable Architecture</h4>
                <p className="text-gray-400">We build systems that grow with your business, handling millions of users with ease.</p>
              </div>
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center text-gold mb-6">
                  <ShieldCheck />
                </div>
                <h4 className="text-xl font-bold mb-4">Enterprise Security</h4>
                <p className="text-gray-400">Security is at the core of everything we build, ensuring your data and users are always protected.</p>
              </div>
            </div>
          </div>
        </section>
      </GeneralPageTemplate>

      <section className="cta-section">
        <h2 className="cta-title">
          Ready to <br /> Digitalize?
        </h2>
        <div className="flex justify-center">
          <Link href="/contactus" className="cta-btn">
            Start Your Project
          </Link>
        </div>
      </section>

      <Footer />

      <style jsx global>{`
        .font-futura { font-family: 'Futura', sans-serif; }
        .font-poppins { font-family: 'Poppins', sans-serif; }
        .text-gold { color: #c9a34d; }
        .bg-gold\/20 { background-color: rgba(201, 163, 77, 0.2); }
      `}</style>
    </div>
  );
}
