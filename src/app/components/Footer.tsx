import React from "react";
import styles from "./Footer.module.css";
import logo from "@/images/black_logo.png";
import '../../styles/globals.css'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube} from "react-icons/fa";
 
const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Logo Section */}
        <div className={styles.logoSection}>
          <img
            src={logo.src}
            alt="NERDIENCE Logo"
            className={styles.logo}  // Use the class from CSS
          />
          <p>
            Nerdience builds intelligent, secure, and <br></br>scalable tech solutions
            that empower<br></br> businesses to grow fearlessly.
          </p>
          <div className={styles.socialIcons}>
            <span>
              <FaFacebookF size={24} color="#0D0D0D;" />
            </span>
            <span>
              <FaTwitter size={24} color="#0D0D0D;" />
            </span>
            <span>
              <FaInstagram size={24} color="#0D0D0D;" />
            </span>
            <span>
              <FaLinkedinIn size={24} color="#0D0D0D;" />
            </span>
            <span>
              <FaYoutube size={24} color="#0D0D0D;" />
            </span>
          </div>
        </div>
 
        {/* Links Section */}
        <div className={styles.linksSection}>
          <div>
            <h3>Company</h3>
            <p>About us</p>
            <p>Blog</p>
            <p>Contact us</p>
          </div>
          <div>
            <h3>Our Services</h3>
            <p>Cloud Platform & SRE</p>
            <p>Data & AI</p>
            <p>Digital Products</p>
          </div>
          <div>
            <h3>Our Information</h3>
            <p>Privacy</p>
            <p>User terms and condition</p>
            <p>Return Policy</p>
          </div>
          <div>
            <h3>Contact Info</h3>
            <p>+91 XXXXXXXXXX</p>
            <p>support@.com</p>
            <p>00070 Mumbai, India</p>
          </div>
        </div>
      </div>
 
      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
  <p>Copyright Nerdience, All Rights Reserved</p>
  <div>
   
    <span style={{marginRight: "-10px"}}>Privacy Policy</span>
    <div style= {{marginRight: "-15px"}}className={styles.separator}></div> {/* Vertical line */}
    <span style={{marginRight: "1px"}}>Terms & Conditions</span>
  </div>
</div>



    </footer>
  );
};
 
export default Footer;