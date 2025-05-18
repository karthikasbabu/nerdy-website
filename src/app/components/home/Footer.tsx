import React from "react";
import styles from "../../../styles/Footer.module.css";
import logo from "@/images/nerdyblack.png";
import '../../../styles/globals.css';
import { FaLinkedinIn } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Logo Section */}
        <div className={styles.logoSection}>
          <img
            src={logo.src}
            alt="NERDIENCE Logo"
            className={styles.logo} // Use the class from CSS
          />
          <p>
            Nerdience builds intelligent, secure, and <br />
            scalable tech solutions that empower <br />
            businesses to grow fearlessly.
          </p>
          <div className={styles.socialIcons}>
            <a href="https://www.linkedin.com/company/nerdience/" target="_blank" rel="noopener noreferrer">
  <FaLinkedinIn size={24} color="#0D0D0D" />
</a>

          </div>
        </div>

        {/* Links Section */}
        <div className={styles.linksSection}>
          <div>
            <h3>Contact Info</h3>
            <p><a href="tel:+917736774080">+91 7736774080</a></p>
<p><a href="mailto:info@nerdience.com">info@nerdience.com</a></p>
            <p><a href="https://www.google.com/maps?q=ABAD+Nucleus+Mall,+682304,+Cochin,+Kerala,+India" target="_blank">ABAD Nucleus Mall, 682304, Cochin, Kerala, India</a></p>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <p>Nerdience Technologies Pvt Ltd © All Rights Reserved</p>
        <div>
          <span style={{ marginRight: "-10px" }}>Privacy Policy</span>
          <div
            style={{ marginRight: "-15px" }}
            className={styles.separator}
          ></div>
          <span style={{ marginRight: "1px" }}>Terms & Conditions</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
