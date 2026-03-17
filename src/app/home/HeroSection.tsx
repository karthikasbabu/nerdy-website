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
import { X, ChevronsDown } from "lucide-react";
import { VersionsDropdown } from "@/components/VersionsDropdown";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}


const HeroSection: React.FC = () => {
  const router = useRouter();
  const [isBottom, setIsBottom] = useState(false);
  const [isOnWhite, setIsOnWhite] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isScrollingUp, setIsScrollingUp] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<(HTMLElement | null)[]>([]);
  const lastScrollY = useRef(0);

  const menuRef = useRef<HTMLDivElement>(null);
  const menuContentRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<(HTMLElement | null)[]>([]);
  
  const handleConsultationClick = () => {
    router.push("/contactus?tab=enquiry");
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
      
      // Determine if scrolling up
      if (scrollY > 100) {
        setIsScrollingUp(scrollY < lastScrollY.current);
      } else {
        setIsScrollingUp(false); // Reset at top
      }
      lastScrollY.current = scrollY;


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


    }, heroRef);

    return () => ctx.revert();
  }, []);



  // Close menu on scroll if scrolled far
  useEffect(() => {
    const handleScrollClose = () => {
      // close nav on scroll
      if (isNavOpen && window.scrollY > 100) {
        setIsNavOpen(false);
      }
    };
    window.addEventListener("scroll", handleScrollClose);
    return () => window.removeEventListener("scroll", handleScrollClose);
  }, [isNavOpen]);

  return (
    <section ref={heroRef} className="hero-section">

      {/* ── Top Header Bar — fades out on scroll, but shows if menu is opened or scrolling up ── */}
      <div className={`hero-top-bar ${(!scrolled || isNavOpen || isScrollingUp) ? "" : "scrolled"}`}>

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

        {/* Get in Touch — top right */}
        <div className="hero-cta-fixed">
          <Link href="/contactus?tab=enquiry">
            <button className="contact-button">Get in Touch</button>
          </Link>
        </div>
      </div>

      {/* ── Dynamic Island Pill (Top Center) ── */}
      <nav className={`hero-nav-island ${(!scrolled || isNavOpen || isScrollingUp) ? "expanded-top" : "collapsed"}`}>
        {[
          { label: "Home", href: "/" },
          { label: "About", href: "/aboutus" },
          { label: "Solutions", href: "/solutions" },
          { label: "Case Studies", href: "/CaseStudies" },
          { label: "Blogs", href: "/blogs" },
          { label: "Join", href: "/join" },
          { label: "Contact", href: "/contactus" },
        ].map((link) => (
          <Link 
            key={link.href} 
            href={link.href} 
            className="hero-nav-link"
            onClick={() => setIsNavOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <VersionsDropdown className="hero-nav-link" />
      </nav>

      {/* ── Top Nav Menus Trigger (Favicon) ── */}
      <div className={`hero-side-nav ${(scrolled && !isNavOpen && !isScrollingUp) ? "scrolled" : ""}`}>
        <button 
          className={`favicon-btn ${isNavOpen ? 'active' : ''}`}
          onClick={() => setIsNavOpen(!isNavOpen)}
          aria-label="Toggle Menu"
        >
          {/* The X icon */}
          <X size={26} color="black" strokeWidth={2.5} />
          
          {/* The Favicon */}
          <Image 
            src="/favicon-removebg-preview.png" 
            alt="Menu" 
            width={42} 
            height={42} 
            className="favicon-icon"
          />
        </button>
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
              <span className="text-outline-gold">innovation</span>
            </h1>
            
            {/* New Main CTA beneath the heading left-aligned */}
            <button className="hero-main-cta-btn" onClick={handleConsultationClick}>
              <span>Get a Free Consultation</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <div className="hero-left-bottom">

            <div className="hero-divider" />
            <p className="hero-desc">
              Every solution is designed around your business goals 
              — so you can focus on growth, while we take care of 
              your digital transformation.
            </p>
          </div>
        </div>

        {/* Center — Hero Video */}
        <div
          className="hero-center"
          ref={(el) => { if (el) elementsRef.current[1] = el; }}
        >
          <div className="hero-video-card">
            <video
              className="hero-video"
              src="/3f7ea803b62bbf5cc98ff56a1db6c385.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="hero-right" ref={(el) => { if (el) elementsRef.current[2] = el; }}>
          <div className="hero-right-top">
            <h1 className="hero-heading-main hero-heading-main--right">
              We are
              <br />
              <span className="text-outline-gold">resonance</span>
            </h1>
          </div>

          <div className="hero-right-bottom">
            <button className="hero-scroll-indicator-horizontal" onClick={handleScrollToNext} aria-label={isBottom ? "Back to top" : "Scroll down"}>
              <div className="hero-animated-arrow">
                <ChevronsDown size={28} className={`hero-scroll-icon ${isBottom ? 'rotate-180' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
