"use client";
import React from "react";
import styles from "../../styles/CaseStudies.module.css";
import Link from "next/link";

const CaseStudiesMain = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Transforming Ideas into <br />{" "}
            <span className={styles.gradientText}>Success Stories</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Discover how Nerdience empowers businesses with scalable,
            innovative, and secure technology solutions.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className={styles.gridSection}>
        <h2 className={styles.sectionTitle}>Featured Case Study</h2>
        <div className={styles.grid}>
          {/* Case Study 1 */}
          <div className={styles.card}>
            <img src="/images/case1.png" alt="Case Study 1" />
            <h3>Modernizing WordPress with CI/CD, Docker & Composer</h3>
            <p>
              How Nerdience modernized a WordPress deployment with Composer,
              Docker, and Bitbucket Pipelines on DigitalOcean, with Site24x7
              monitoring.
            </p>
            <Link
              href="/CaseStudies/wordpress-modernization"
              className={styles.ctaLink}
            >
              Read More →
            </Link>
          </div>

          {/* Other case studies are hidden for now */}
          {/*
          <div className={styles.card}>
            <img src="/images/case2.jpg" alt="Case Study 2" />
            <h3>AI-Powered Analytics for Retail</h3>
            <p>
              Leveraging Data & AI, we helped a retail chain boost sales by 25%
              with real-time insights and recommendations.
            </p>
            <Link href="/case-studies/ai-analytics" className={styles.ctaLink}>
              Read More →
            </Link>
          </div>

          <div className={styles.card}>
            <img src="/images/case3.jpg" alt="Case Study 3" />
            <h3>Cybersecurity Reinforcement</h3>
            <p>
              Designed a zero-trust architecture, preventing 98% of threats and
              ensuring compliance for a fintech client.
            </p>
            <Link href="/case-studies/cybersecurity" className={styles.ctaLink}>
              Read More →
            </Link>
          </div>
          */}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <h2>
          Let’s Build{" "}
          <span className={styles.gradientText2}>Your Success Story</span>
        </h2>
        <p>
          Ready to innovate and scale fearlessly? Partner with Nerdience for
          your next big transformation.
        </p>
        <Link href="/contactus?tab=enquiry" className={styles.ctaButton}>
          Get in Touch →
        </Link>
      </section>
    </div>
  );
};

export default CaseStudiesMain;
