"use client";
import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import styles from "../../styles/comingSoon.module.css";
import logo from "@/images/nerdwhite.png";
import maintenance from "@/images/maintanence.png";
import { Mail, MapPin, Phone } from "lucide-react";

const LaunchingSoonPage = () => {
  const launchDate = React.useMemo(() => new Date("2025-06-01T00:00:00"), []);

  const calculateTimeLeft = useCallback(() => {
    const now = new Date();
    const difference = launchDate.getTime() - now.getTime();
  
    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }
  
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }, [launchDate]);

  const [timeLeft, setTimeLeft] = useState(null);
  const [userEmail, setUserEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendEmail = async () => {
    if (!userEmail) {
      setStatusMessage("Please enter an email address.");
      return;
    }

    setLoading(true);
    setStatusMessage("");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatusMessage("Notification email sent successfully!");
        setUserEmail("");
      } else {
        setStatusMessage(`Failed to send email: ${data.message}`);
      }
    } catch (err) {
      console.error(err);
      setStatusMessage("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  return (
    <section
      className={styles.backgroundSection}
      style={{ backgroundImage: `url(${maintenance.src})` }}
    >
      <header className={styles.header}>
        <div className={styles["contact-button-wrapper"]}>
          <a href="tel:+91 7736774080" className={styles["contact-button"]}>
            Get in Touch
          </a>
        </div>
        <div className={styles["logo-wrapper"]}>
          <Image src={logo} alt="NERDIENCE Logo" className={styles.logo} />
        </div>
      </header>

      <main className={styles.main}>
        <h1>We Are</h1>
        <h2>Launching Soon</h2>
        {timeLeft && (
          <div className={styles.timer}>
            <span>{timeLeft.days.toString().padStart(2, "0")}</span>
            <span className={styles.yellow}>{timeLeft.hours.toString().padStart(2, "0")}</span>
            <span>{timeLeft.minutes.toString().padStart(2, "0")}</span>
            <span>{timeLeft.seconds.toString().padStart(2, "0")}</span>
          </div>
        )}
        <div className={styles.description}>
          <p className={styles.tagline}>Innovating the Future Technology</p>
          <p className={styles.subtext}>&quot;Next-Gen Solutions for a Connected World&quot;</p>
        </div>
        <button className={styles.waitbutton}>Wait for it</button>

        <div className={styles.description}>
          <p className={styles.tagline2}>Want to be notified?</p>
          <p className={styles.subtext2}>You will be notified when the website is live.</p>
          <div className={styles["notify-wrapper"]}>
            <div className={styles["input-wrapper"]}>
              <label className={styles.label}>Enter your E-mail</label>
              <input
                type="email"
                placeholder="Your email"
                className={styles.input}
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
              />
            </div>
            <button
              className={styles["notify-button"]}
              onClick={handleSendEmail}
              disabled={loading}
            >
              {loading ? "Sending..." : "Notify Me"}
            </button>
          </div>
          {statusMessage && (
            <p style={{ marginTop: "10px", color: "#ffd700" }}>{statusMessage}</p>
          )}
        </div>

        <footer className={styles.footer}>
          <div className={styles["logo-wrapper2"]}>
            <Image src={logo} alt="NERDIENCE Logo" className={styles.logo} />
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
