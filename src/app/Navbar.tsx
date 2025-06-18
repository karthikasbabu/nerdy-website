"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import "../styles/navbar.css";
import logo from "@/images/nerdwhite.png";

interface NavbarProps {
  transparent?: boolean;
}


export default function Navbar({ transparent = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const toggleMenu = () => {
  setMenuOpen((prev) => !prev);
  console.log("Menu open state:", !menuOpen); // Debugging line
};



  const navigateToContact = (tab: string = "connect") => {
    router.push(`/contactus?tab=${tab}`);
  };

  const navigateToEnquiry = () => {
    router.push(`/contactus?tab=enquiry`);
  };

  return (
    <header className={`navbar-header ${transparent ? "transparent" : "black"}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo-wrapper">
          <Link href="/" passHref>
            <Image src={logo} alt="NERDIENCE Logo" className="navbar-logo" />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link href="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
            Home
          </Link>
          <Link href="/aboutus" className={`nav-link ${pathname === "/aboutus" ? "active" : ""}`}>
            About
          </Link>
          <Link href="/solutions" className={`nav-link ${pathname === "/solutions" ? "active" : ""}`}>
            Solutions
          </Link>
          <Link href="/CaseStudies" className={`nav-link ${pathname === "/CaseStudies" ? "active" : ""}`}>
            Case Studies
          </Link>
          <Link href="/join" className={`nav-link ${pathname === "/join" ? "active" : ""}`}>
            Join
          </Link>
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigateToContact();
            }}
            className={`nav-link ${pathname.startsWith("/contactus") ? "active" : ""}`}
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Toggle Button */}
        <button className="menu-toggle" onClick={toggleMenu}>
          ☰
        </button>

        {/* Get in Touch Button */}
        <button className="get-in-touch-btn" onClick={navigateToEnquiry}>
          Get in Touch
        </button>
      </div>

        {/* Mobile Navigation */}
      <nav className={`mobile-nav ${menuOpen ? "active" : ""}`}>
        <div className="mobile-nav-list">
          <Link href="/" className="mobile-nav-link">Home</Link>
          <Link href="/aboutus" className="mobile-nav-link">About</Link>
          <Link href="/solutions" className="mobile-nav-link">Solutions</Link>
          <Link href="/CaseStudies" className="mobile-nav-link">Case Studies</Link>
          <Link href="/join" className="mobile-nav-link">Join</Link>
          <Link href="/contactus" className="mobile-nav-link">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
