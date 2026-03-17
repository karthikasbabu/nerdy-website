"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import "../styles/navbar.css";
import logo from "@/images/nerdwhite.png";
import { VersionsDropdown } from "@/components/VersionsDropdown";

interface NavbarProps {
  transparent?: boolean;
}

export default function Navbar({ transparent = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigateToEnquiry = () => {
    router.push(`/contactus?tab=enquiry`);
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/aboutus" },
    { label: "Solutions", href: "/solutions" },
    { label: "Case Studies", href: "/CaseStudies" },
    { label: "Blogs", href: "/blogs" },
    { label: "Join", href: "/join" },
    { label: "Contact", href: "/contactus" },
  ];

  return (
    <header
      ref={navRef}
      className={`navbar-header ${transparent ? "transparent" : "black"} ${scrolled ? "scrolled" : ""}`}
    >
      <div className="navbar-container">
        <div className="logo-wrapper">
          <Link href="/" passHref>
            <Image src={logo} alt="NERDIENCE Logo" className="logo" priority />
          </Link>
        </div>

        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${
                link.href === "/"
                  ? pathname === "/" ? "active" : ""
                  : pathname.startsWith(link.href) ? "active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <VersionsDropdown />
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <button className="get-in-touch-btn" onClick={navigateToEnquiry}>
          Get in Touch
        </button>
      </div>

      <nav className={`mobile-nav ${menuOpen ? "active" : ""}`}>
        <div className="mobile-nav-list">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`mobile-nav-link ${pathname === link.href ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {/* Version Selector for Mobile */}
          <div className="mobile-versions-section">
             <span className="dropdown-label">Versions</span>
             <div className="mobile-versions-grid">
                <Link href="/v6" className="mobile-v-link">Home V6</Link>
                <Link href="/v5" className="mobile-v-link">Home V5</Link>
                <Link href="/home-v4" className="mobile-v-link">Home V4</Link>
                <Link href="/home-v3" className="mobile-v-link">Home V3</Link>
                <Link href="/home-v2" className="mobile-v-link">Home V2</Link>
                <Link href="/v1" className="mobile-v-link">Home V1</Link>
                <Link href="/solutions" className="mobile-v-link">Solutions</Link>
                <Link href="/solutions-grid" className="mobile-v-link">Grid View</Link>
                <Link href="/solutions-new" className="mobile-v-link">Solutions New</Link>
             </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
