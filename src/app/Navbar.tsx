"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import Link from "next/link";
import '../styles/navbar.css';
import logo from "@/images/nerdwhite.png";

interface NavbarProps {
  transparent?: boolean;
}

export default function Navbar({ transparent = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState("");

  useEffect(() => {
    // Access router only on the client
    if (typeof window !== "undefined") {
      const { pathname } = window.location;
      setCurrentPath(pathname);
    }
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const isActive = (path: string) => currentPath === path;

  return (
    <>
      <header className={`navbar-header ${transparent ? "transparent" : "black"}`}>
        <div className="navbar-container">
          {/* Logo */}
          <div className="logo-wrapper">
            <Image src={logo} alt="NERDIENCE Logo" className="logo" />
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <Link href="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>Home</Link>
            <Link href="/aboutus" className={`nav-link ${isActive("/aboutus") ? "active" : ""}`}>About</Link>
            <Link href="/solutions" className={`nav-link ${isActive("/solutions") ? "active" : ""}`}>Solutions</Link>
            <Link href="/CaseStudies" className={`nav-link ${isActive("/CaseStudies") ? "active" : ""}`}>Case Studies</Link>
            <Link href="/join" className={`nav-link ${isActive("/join") ? "active" : ""}`}>Join</Link>
            <Link href="/contactus" className={`nav-link ${isActive("/contactus") ? "active" : ""}`}>Contact</Link>
          </nav>

          {/* Mobile Toggle Button */}
          <button className="menu-toggle" onClick={toggleMenu}>
            ☰
          </button>

          {/* Get in Touch Button */}
          <Link href="/contactus?tab=enquiry">
            <button className="get-in-touch-btn">Get in Touch</button>
          </Link>
        </div>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${menuOpen ? "active" : ""}`}>
          <div className="mobile-nav-list">
            <Link href="/" className={`mobile-nav-link ${isActive("/") ? "active" : ""}`}>Home</Link>
            <Link href="/aboutus" className={`mobile-nav-link ${isActive("/aboutus") ? "active" : ""}`}>About</Link>
            <Link href="/solutions" className={`mobile-nav-link ${isActive("/solutions") ? "active" : ""}`}>Solutions</Link>
            <Link href="/CaseStudies" className={`mobile-nav-link ${isActive("/CaseStudies") ? "active" : ""}`}>Case Studies</Link>
            <Link href="/join" className={`mobile-nav-link ${isActive("/join") ? "active" : ""}`}>Join</Link>
            <Link href="/contactus" className={`mobile-nav-link ${isActive("/contactus") ? "active" : ""}`}>Contact</Link>
          </div>
        </nav>
      </header>
    </>
  );
}
