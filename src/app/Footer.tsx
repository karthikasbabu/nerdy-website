"use client";
import React, { useState, useEffect } from "react";
import styles from "../styles/Footer.module.css";
import Image from "next/image";
import Link from "next/link";
import logo from "@/images/nerdyblack.png";
import "../styles/globals.css";
import { FaLinkedinIn } from "react-icons/fa";

const Footer: React.FC = () => {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    // Dynamically set the year when the component is mounted
    setYear(new Date().getFullYear());
  }, []);

  const handlePrivacyPolicyClick = () => {
    window.open("/privacy_policy.pdf", "_blank");
  };

  const handleTermsClick = () => {
    window.open("/terms_conditions.pdf", "_blank");
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Logo Section */}
        <div className={styles.logoSection}>
          <Link href="/">
            <Image src={logo} alt="NERDIENCE Logo" className={styles.logo} />
          </Link>
          <p>
            Nerdience builds intelligent, secure, and <br />
            scalable tech solutions that empower <br />
            businesses to grow fearlessly.
          </p>
          <div className={styles.socialIcons}>
            <a
              href="https://www.linkedin.com/company/nerdience/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn size={24} color="#0D0D0D" />
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className={styles.linksSection}>
          {/* First Contact Info */}
          <div>
            <h3>Contact Info</h3>
            <p>
              <a href="tel:+917736774080">+91 7736774080</a>
            </p>
            <p>
              <a href="mailto:info@nerdience.com">info@nerdience.com</a>
            </p>
          </div>

          {/* HR Queries */}
          <div>
            <h3>HR Related Queries</h3>
            <p>
              <a href="tel:+917356134080">+91 7356134080</a>
            </p>
            <p>
              <a href="mailto:hr@nerdience.com">hr@nerdience.com</a>
            </p>
          </div>

          {/* Sales Queries */}
          <div>
            <h3>Sales-Related Queries</h3>
            <p>
              <a href="tel:+917736774080">+91 7736774080</a>
            </p>
            <p>
              <a href="mailto:sales@nerdience.com">sales@nerdience.com</a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <p>
          Nerdience Technologies Pvt Ltd © {year || "Loading..."} All Rights Reserved
        </p>
        <div>
          <span
            style={{ marginRight: "-10px", cursor: "pointer" }}
            onClick={handlePrivacyPolicyClick}
          >
            Privacy Policy
          </span>
          <div
            style={{ marginRight: "-15px" }}
            className={styles.separator}
          ></div>
          <span
            style={{ marginRight: "1px", cursor: "pointer" }}
            onClick={handleTermsClick}
          >
            Terms & Conditions
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
