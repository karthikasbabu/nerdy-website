"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState, useCallback } from "react";
import whiteLogo from "@/images/nerdwhite.png";
import blackLogo from "@/images/nerdyblack.png";
import "../../styles/globals.css";
import "../../styles/hero.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import dynamic from "next/dynamic";
import { Menu, X, Home, Info, Cpu, Briefcase, Mail, FileText, Users, ChevronsDown } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HeroVisual = dynamic(() => import("./HeroVisual3D"), {
  ssr: false,
  loading: () => <div className="hero-visual-3d-loading" />,
});

const HeroSection: React.FC = () => {
  const router = useRouter();
  const [isBottom, setIsBottom] = useState(false);
  const [isOnWhite, setIsOnWhite] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<(HTMLElement | null)[]>([]);
  const rotateTextRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuContentRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<(HTMLElement | null)[]>([]);

  const handleExploreClick = () => {
    router.push("/solutions");
  };

  const handleLogoClick = () => {
    router.push("/");
  };

  const handleScrollToNext = useCallback(() => {
    if (isBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  }, [isBottom]);

  useEffect(() => {
    const checkScroll = () => {
      const scrollY = window.scrollY;
      const { scrollHeight, clientHeight } = document.documentElement;
      setIsBottom(scrollY + clientHeight >= scrollHeight - 10);
      const heroHeight = document.querySelector(".hero-section")?.clientHeight || 0;
      setIsOnWhite(scrollY >= heroHeight - 100);
      setScrolled(scrollY > 50);
    };

    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = elementsRef.current.filter(Boolean);
      gsap.fromTo(
        els,
        { opacity: 0, y: 40, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.2,
          stagger: 0.15,
          ease: "power4.out",
          delay: 0.2
        }
      );

      // Rotating text continuous infinite animation
      if (rotateTextRef.current) {
        gsap.to(rotateTextRef.current, {
          rotation: 360,
          duration: 15,
          repeat: -1,
          ease: "none",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);



  // Menu Animation & Scroll Close Logic
  useEffect(() => {
    const handleScroll = () => {
      if (isNavOpen) setIsNavOpen(false);
    };

    window.addEventListener("scroll", handleScroll);

    if (isNavOpen) {
      // Open Animation
      gsap.fromTo(menuContentRef.current, 
        { x: "100%" },
        { x: 0, duration: 0.7, ease: "power3.out" }
      );
      gsap.fromTo(menuItemsRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.1, duration: 0.5, delay: 0.2, ease: "back.out(1.7)" }
      );
    } else {
      // Close Animation
      gsap.to(menuContentRef.current, { x: "100%", duration: 0.5, ease: "power3.in" });
      gsap.to(menuItemsRef.current, { x: 100, opacity: 0, duration: 0.3 });
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isNavOpen]);

  return (
    <section ref={heroRef} className="hero-section">
      {/* ── Background Elements ── */}
      <div className="hero-grid-bg" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      {/* ── Full Width 3D Visual ── */}
      <div className="hero-visual-full">
        <HeroVisual />
      </div>

      {/* ── Top Header Bar — fades out on scroll ── */}
      <div className={`hero-top-bar ${scrolled ? "scrolled" : ""}`}>

        {/* Logo — top left */}
        <div
          className="hero-logo-fixed"
          onClick={handleLogoClick}
          style={{ cursor: "pointer" }}
        >
          <Image
            src={isOnWhite ? blackLogo : whiteLogo}
            alt="NERDIENCE"
            className="logo"
            priority
          />
        </div>

        {/* Dynamic Island — centered nav links pill */}
        <nav className="hero-nav-island">
          {[
            { label: "Home", href: "/" },
            { label: "About", href: "/aboutus" },
            { label: "Solutions", href: "/solutions" },
            { label: "Case Studies", href: "/CaseStudies" },
            { label: "Blogs", href: "/blogs" },
            { label: "Join", href: "/join" },
            { label: "Contact", href: "/contactus" },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="hero-nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Get in Touch — top right */}
        <div className="hero-cta-fixed">
          <Link href="/contactus?tab=enquiry">
            <button className="contact-button">Get in Touch</button>
          </Link>
        </div>

      </div>

      {/* ── Hamburger Trigger (Middle-Right) ── */}
      <div className={`hero-side-nav ${scrolled ? "scrolled" : ""}`}>
        <button 
          className={`hamburger-btn ${isNavOpen ? 'active' : ''}`}
          onClick={() => setIsNavOpen(!isNavOpen)}
          aria-label="Toggle Menu"
        >
          {isNavOpen ? <X size={32} color="white" /> : (
            <>
              <div className="hamburger-line" />
              <div className="hamburger-line" />
              <div className="hamburger-line" />
            </>
          )}
        </button>
      </div>

      {/* ── Arch-Shaped Navbar Overlay ── */}
      <div className={`arch-menu-overlay ${isNavOpen ? 'open' : ''}`} ref={menuRef}>
        <div className="arch-menu-content" ref={menuContentRef}>
          <nav className="arch-nav">
            {[
              { icon: <Home size={18} />, label: "Home", href: "/" },
              { icon: <Info size={18} />, label: "About", href: "/aboutus" },
              { icon: <Cpu size={18} />, label: "Solutions", href: "/solutions" },
              { icon: <FileText size={18} />, label: "Blogs", href: "/blogs" },
              { icon: <Briefcase size={18} />, label: "Case Studies", href: "/CaseStudies" },
              { icon: <Users size={18} />, label: "Join", href: "/join" },
              { icon: <Mail size={18} />, label: "Contact", href: "/contactus" }
            ].map((item, index) => (
              <Link 
                key={index} 
                href={item.href}
                className="arch-nav-item"
                ref={el => { menuItemsRef.current[index] = el; }}
                onClick={() => setIsNavOpen(false)}
              >
                <div className="arch-icon-box">{item.icon}</div>
                <span className="arch-label">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* ── Hero Content (Jesko-style Overlay Layout) ── */}
      <div className="hero-jesko-layout">
        
        {/* Left Column */}
        <div className="hero-left" ref={(el) => { if (el) elementsRef.current[0] = el; }}>
          <div className="hero-left-top">
            <h1 className="hero-heading-main">
              <span className="hero-heading-we-are">
                We are
                <div className="hero-rotating-text-wrapper" ref={rotateTextRef}>
                  <svg viewBox="0 0 100 100" width="100%" height="100%">
                    <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                    <text fill="#ffffff">
                      <textPath href="#circlePath" startOffset="0%" textLength="232" className="hero-rotating-text-path">
                        S<tspan fill="#00F4E8">O</tspan>LVING T<tspan fill="#FFD422">O</tspan>M<tspan fill="#BA75FF">O</tspan>RR<tspan fill="#00F4E8">O</tspan>W&apos;S CH<tspan fill="#FFD422">A</tspan>LLENG<tspan fill="#F8B100">E</tspan>S, T<tspan fill="#00F4E8">O</tspan>DAY •
                      </textPath>
                    </text>
                  </svg>
                </div>
              </span>
              <br />
              <span className="text-brand-gold">innovation</span>
            </h1>
          </div>
          
          <div className="hero-left-bottom">
            <h2 className="hero-heading-sub">
              Y<span className="text-brand-gold">o</span>ur
              <br />
              d<span className="text-accent-cyan">i</span>git<span className="text-accent-purple">a</span>l f<span className="text-accent-amber">u</span>t<span className="text-brand-gold">u</span>re
              <br />
              r<span className="text-accent-cyan">e</span>aliz<span className="text-accent-purple">e</span>d
            </h2>
            <div className="hero-divider" />
            <p className="hero-desc">
              Every solution is designed around your business goals 
              — so you can focus on growth, while we take care of 
              your digital transformation.
            </p>
          </div>
        </div>

        {/* Center — CTA Button */}
        <div className="hero-center" ref={(el) => { if (el) elementsRef.current[1] = el; }}>
          {/* The CTA is central and floating at the bottom edge */}
          <button className="hero-cta-btn--center" onClick={handleExploreClick} ref={(el) => { if (el) elementsRef.current[3] = el; }}>
            <span>Explore Solutions</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Right Column */}
        <div className="hero-right" ref={(el) => { if (el) elementsRef.current[2] = el; }}>
          <div className="hero-right-top">
            <h1 className="hero-heading-main hero-heading-main--right">
              We are
              <br />
              <span className="text-brand-gold">resonance</span>
            </h1>
          </div>

          <div className="hero-right-bottom">
            <button className="hero-scroll-indicator-horizontal" onClick={handleScrollToNext}>
              <div className="hero-scroll-arrows">
                <ChevronsDown size={20} className="hero-scroll-icon" />
              </div>
              <div className="hero-scroll-info">
                <span className="hero-scroll-text">
                  {isBottom ? "Back to top" : "Scroll down"}
                </span>
                <div className="hero-scroll-progress-track">
                  <div className="hero-scroll-progress-thumb" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom Glow Divider ── */}
      <div className="hero-bottom-glow" />
    </section>
  );
};

export default HeroSection;
