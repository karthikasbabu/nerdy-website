"use client";
import React, { useState, useEffect } from "react";
import styles from "../styles/Footer.module.css";
import Image from "next/image";
import Link from "next/link";
import "../styles/globals.css";
import { FaLinkedinIn } from "react-icons/fa";
import logo from "@/images/nerdyblack.png";

const Footer: React.FC = () => {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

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
        <div className={styles.policyLinks}>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <span className={styles.separator}></span>
          <Link href="/terms-conditions">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
