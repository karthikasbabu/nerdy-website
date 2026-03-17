"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import "../styles/navbar.css";

const versions = {
  home: [
    { label: "Original", href: "/" },
    { label: "Home V1", href: "/v1" },
    { label: "Home V2", href: "/v2" },
    { label: "Home V3", href: "/v3" },
    { label: "Home V4", href: "/v4" },
    { label: "Home V5", href: "/v5" },
    { label: "Home V6", href: "/v6" },
  ],
  solutions: [
    { label: "Original", href: "/solutions" },
    { label: "Grid View", href: "/solutions-grid" },
    { label: "Premium (New)", href: "/solutions-new" },
  ]
};

export const VersionsDropdown: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <div 
      className={`versions-dropdown-wrapper ${className}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button 
        className="nav-link versions-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        Versions
        <ChevronDown size={14} className={`dropdown-arrow ${isOpen ? 'rotated' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="versions-dropdown-menu">
          <div className="dropdown-section">
            <h4 className="dropdown-label">Home</h4>
            <div className="dropdown-list">
              {versions.home.map(v => (
                <Link 
                  key={v.href} 
                  href={v.href} 
                  className={`dropdown-item ${isActive(v.href) ? 'active' : ''}`}
                >
                  {v.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="dropdown-divider" />
          
          <div className="dropdown-section">
            <h4 className="dropdown-label">Solutions</h4>
            <div className="dropdown-list">
              {versions.solutions.map(v => (
                <Link 
                  key={v.href} 
                  href={v.href} 
                  className={`dropdown-item ${isActive(v.href) ? 'active' : ''}`}
                >
                  {v.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
