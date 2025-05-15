"use client";
import React, { useState, useEffect } from "react";
import styles from "./comingSoon.module.css";
import logo from "@/images/nerdwhite.png";
import maintenance from "@/images/maintanence.png";
import { Mail, MapPin, Phone } from "lucide-react";

const LaunchingSoonPage = () => {
  const launchDate = new Date("2025-06-01T00:00:00"); // Set your launch datetime here

  const calculateTimeLeft = () => {
    const now = new Date();
    const difference = launchDate.getTime() - now.getTime(); // FIXED here

    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className={styles.backgroundSection}
      style={{
        backgroundImage: `url(${maintenance.src})`,
      }}
    >
      {/* Optional overlay if you want to add dark layer, else remove */}
      {/* <div className={styles.overlay}></div> */}

      {/* Navbar */}
      <header className={styles.header}>
        <div className={styles["contact-button-wrapper"]}>
  <a href="tel:+91 7736774080" className={styles["contact-button"]}>
    Get in Touch
  </a>
</div>

        <div className={styles["logo-wrapper"]}>
          <img src={logo.src} alt="NERDIENCE Logo" className={styles.logo} />
        </div>
      </header>

      {/* Content Section */}
      <main className={styles.main}>
        <h1>We Are</h1>
        <h2>Launching Soon</h2>
        <div className={styles.timer}>
          <span>{timeLeft.days.toString().padStart(2, "0")}</span>
          <span className={styles.yellow}>{timeLeft.hours.toString().padStart(2, "0")}</span>
          <span>{timeLeft.minutes.toString().padStart(2, "0")}</span>
          <span>{timeLeft.seconds.toString().padStart(2, "0")}</span>
        </div>
        <div className={styles.description}>
          <p className={styles.tagline}>Innovating the Future Technology</p>
          <p className={styles.subtext}>"Next-Gen Solutions for a Connected World"</p>
        </div>
        <button className={styles.waitbutton}>Wait for it</button>

        {/* Notification Section */}
        <div className={styles.description}>
          <p className={styles.tagline2}>Want to be notified?</p>
          <p className={styles.subtext2}>You will be notified when the website is live.</p>
          <div className={styles["input-wrapper"]}>
            <label className={styles.label}>Enter your E-mail</label>
            <input
              type="email"
              placeholder="Your email"
              className={styles.input}
            />
          </div>
        </div>

        {/* Footer Section */}
        <footer className={styles.footer}>
          <div className={styles["logo-wrapper2"]}>
            <img src={logo.src} alt="NERDIENCE Logo" className={styles.logo} />
          </div>

          <a href="mailto:info@nerdience.com" className={styles.footerItem}>
            <Mail className={styles.icon} />
            info@nerdience.com
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=ABAD+Nucleus+Mall,+682304,+Cochin,+Kerala,+India"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerItem}
          >
            <MapPin className={styles.icon} />
            ABAD Nucleus Mall, 682304, Cochin, Kerala, India
          </a>

          <a href="tel:+917736774080" className={styles.footerItem}>
            <Phone className={styles.icon} />
            +91 7736774080
          </a>

          <p className={styles.rights}>Nerdience Technologies Pvt Ltd © All Rights Reserved</p>
        </footer>
      </main>
    </section>
  );
};

export default LaunchingSoonPage;
