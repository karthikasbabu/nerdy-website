// src/app/case-studies/wordpress-modernization/page.tsx
import React from "react";
import Navbar from "@/app/Navbar";
import Footer from "@/app/Footer";
import styles from "./case-study.module.css";
import Image from "next/image";
import Link from "next/link";
import ScrollButton from "@/app/ScrollButton";

export const metadata = {
  title: "Case Study: Modernizing WordPress with CI/CD, Docker & Composer | Nerdience",
  description:
    "How Nerdience modernized a WordPress deployment with Composer, Docker, and Bitbucket Pipelines on DigitalOcean, with Site24x7 monitoring.",
};

function CaseStudyBody() {
  return (
    <article className={styles.page}>
       {/* Breadcrumb */}
       <nav className={styles.breadcrumb}>
        <Link href="/CaseStudies">← Back to Case Studies</Link>
      </nav>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.kicker}>Case Study</div>
        <h1 className={styles.title}>
          Modernizing WordPress Deployment with CI/CD, Docker, and Composer
        </h1>
        <p className={styles.meta}>
          Nerdience Technologies Private Limited · www.nerdience.com
        </p>
      </header>

      {/* Intro */}
      <section className={styles.block}>
        <h2>Introduction</h2>
        <p>
          This case study explores how we modernised a WordPress deployment pipeline using
          Composer, Docker, and Bitbucket Pipelines, deployed on DigitalOcean with monitoring
          via Site24x7. We introduced environment separation with Non-Production and Production
          setups, enabling controlled testing, automated deployments, and safer release workflows,
          all while keeping costs lean using DigitalOcean’s Droplets and Managed MySQL.
        </p>
      </section>

      <section className={styles.block}>
        <h2>Client Details</h2>
        <p>
          We supported a Europe-based software development company in successfully modernising
          their WordPress environments. Our engagement focused on building a robust, automated
          deployment pipeline and implementing infrastructure best practices, enabling their team
          to ship updates confidently and securely.
        </p>
      </section>

      {/* Problem */}
      <section className={styles.block}>
        <h2>Pain Point / Problem Scenario</h2>
        <p>
          The legacy setup involved a single WordPress instance running on a VPS with manual
          updates and plugin management. Several challenges emerged:
        </p>
        <ul>
          <li>No separation between staging and production: any mistake affected live users</li>
          <li>Manual plugin updates and WordPress core changes led to downtime</li>
          <li>No rollback mechanism or deployment visibility</li>
          <li>Lack of automated testing or code quality control</li>
          <li>Minimal monitoring—most issues were caught post-incident</li>
          <li>High developer onboarding time due to inconsistent environments</li>
        </ul>
      </section>

      {/* Solution Overview */}
      <section className={styles.block}>
        <h2>Solution</h2>
        <h3>Overview</h3>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Tool/Platform</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Docker</td>
                <td>Containerized WordPress environment</td>
              </tr>
              <tr>
                <td>Composer</td>
                <td>Dependency management for WP core/plugins</td>
              </tr>
              <tr>
                <td>Bitbucket Pipelines</td>
                <td>CI/CD automation</td>
              </tr>
              <tr>
                <td>SonarQube</td>
                <td>Code quality checks for custom plugins</td>
              </tr>
              <tr>
                <td>Site24x7</td>
                <td>Endpoint and server monitoring</td>
              </tr>
              <tr>
                <td>DigitalOcean</td>
                <td>Hosting with Droplets + Managed MySQL</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Environment Structure</h3>
        <p>We introduced two isolated environments:</p>

        <div className={styles.columns}>
          <div>
            <h4>Non-Production Environment</h4>
            <ul>
              <li>URL: https://uat.domain.com</li>
              <li>Hosted on a separate Droplet</li>
              <li>Connected to a staging MySQL DB</li>
              <li>Auto-deployed from the <code>develop</code> branch</li>
              <li>Used for internal QA, content testing, and stakeholder review</li>
              <li>Exposed to SonarQube scans via Bitbucket Pipelines</li>
              <li>Monitored via Site24x7 (uptime, performance, functional health endpoints)</li>
            </ul>
          </div>
          <div>
            <h4>Production Environment</h4>
            <ul>
              <li>URL: https://www.domain.com</li>
              <li>Hosted on a separate Droplet with more resources</li>
              <li>Connected to a Managed MySQL production DB</li>
              <li>Deployed from the <code>main</code> branch after approvals and UAT</li>
              <li>Secure environment: no direct changes, everything goes through CI/CD</li>
              <li>Production-grade monitoring, backups, and health checks via Site24x7</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Architecture Diagram (placeholder image) */}
      <section className={styles.block}>
        <h2>Architecture Diagram</h2>
        <div className={styles.figure}>
          {/* Replace this image src with your exported diagram from the PDF */}
          <Image
            src="/images/case-studies/wordpress-modernization/architecture.png"
            alt="Architecture Diagram"
            width={1400}
            height={800}
            className={styles.image}
          />
          <figcaption>High-level view of environments, CI/CD, and monitoring.</figcaption>
        </div>
      </section>

      {/* Deployment & Workflow */}
      <section className={styles.block}>
        <h2>Deployment &amp; Workflow</h2>

        <h3>Project Structure</h3>
        <pre className={styles.code}><code>{`/
├── docker-compose.yml
├── .bitbucket-pipelines.yml
├── composer.json
├── composer.lock
├── web/
│   ├── wp/                # WordPress core (via Composer)
│   └── wp-content/
│       ├── plugins/       # Custom plugins
│       └── themes/        # Custom themes
└── custom-plugins/
`}</code></pre>

        <h3>Bitbucket Pipelines Configuration</h3>
        <pre className={styles.code}><code>{`pipelines:
  branches:
    develop:
      - step:
          name: Deploy to Non-Prod
          script:
            - composer install --no-dev
            - docker-compose -f docker-compose-uat.yml up -d --build
            - echo "Deployed to UAT"
    main:
      - step:
          name: Deploy to Production
          trigger: manual
          script:
            - composer install --no-dev
            - docker-compose -f docker-compose-prod.yml up -d --build
            - echo "Deployed to Production"
`}</code></pre>

        <ul style={{ marginTop: "24px" }}>
  <li>Deployments to UAT are automated on push to <code>develop</code>.</li>
  <li>Production deployments are manual (triggered only after UAT approval).</li>
</ul>

      </section>

      {/* Code Quality */}
      <section className={styles.block}>
        <h2>Code Quality</h2>
        <ul>
          <li>Custom plugins in <code>wp-content/plugins/</code> were scanned using SonarQube CLI.</li>
          <li>Integrated into Bitbucket Pipelines before every deployment.</li>
          <li>Static analysis helped detect vulnerabilities and bad coding practices.</li>
        </ul>
      </section>

      {/* Monitoring */}
      <section className={styles.block}>
        <h2>Monitoring with Site24x7</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Layer</th>
                <th>Monitoring</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Endpoint</td>
                <td>Health checks</td>
                <td><code>/wp-json/health-check/v1/status</code></td>
              </tr>
              <tr>
                <td>Infra-level</td>
                <td>Server &amp; Docker</td>
                <td>CPU, Memory, Disk, Docker status</td>
              </tr>
              <tr>
                <td>Alerting</td>
                <td>Multi-channel</td>
                <td>Email, Slack, and SMS notifications</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: "24px" }}>Site24x7 allowed proactive action before customers noticed issues.</p>
      </section>

      {/* Costs */}
      <section className={styles.block}>
        <h2>Cost-Effective Hosting on DigitalOcean</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Component</th>
                <th>Environment</th>
                <th>Service</th>
                <th>Cost Estimate</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Web Server</td>
                <td>Non-Prod</td>
                <td>2vCPU, 2GB Droplet</td>
                <td>$12/month</td>
              </tr>
              <tr>
                <td>Web Server</td>
                <td>Production</td>
                <td>4vCPU, 8GB Droplet</td>
                <td>$48/month</td>
              </tr>
              <tr>
                <td>MySQL Database</td>
                <td>Non-Prod</td>
                <td>Managed MySQL (1GB)</td>
                <td>$15/month</td>
              </tr>
              <tr>
                <td>MySQL Database</td>
                <td>Production</td>
                <td>Managed MySQL (2GB+)</td>
                <td>$30/month</td>
              </tr>
              <tr>
                <td>Monitoring</td>
                <td>Both</td>
                <td>Site24x7 (Free/Basic)</td>
                <td>Free – $9/month</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: "24px" }}>
          Total monthly cost: ~<b>$100</b> for two environments, significantly less than comparable AWS or
          GCP setups with managed services and monitoring.
        </p>
      </section>

      {/* Benefits */}
      <section className={styles.block}>
        <h2>Benefits</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Area</th>
                <th>Improvement</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Deployment</td>
                <td>CI/CD controlled, rollback-safe deployments</td>
              </tr>
              <tr>
                <td>Staging/UAT</td>
                <td>Safe testing environment before production</td>
              </tr>
              <tr>
                <td>Dependency Mgmt</td>
                <td>Composer enforces consistent plugin/core versions</td>
              </tr>
              <tr>
                <td>Security</td>
                <td>No direct access needed for deployments</td>
              </tr>
              <tr>
                <td>Code Quality</td>
                <td>SonarQube ensures cleaner custom plugin code</td>
              </tr>
              <tr>
                <td>Monitoring</td>
                <td>Full visibility and alerts through Site24x7</td>
              </tr>
              <tr>
                <td>Cost Efficiency</td>
                <td>Scalable infra under $100/month with two environments</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Conclusion */}
      <section className={styles.block}>
        <h2>Conclusion</h2>
        <p>
          By adopting a modern deployment workflow using Composer, Docker, Bitbucket Pipelines,
          and DigitalOcean, we transitioned WordPress from a legacy monolith to a maintainable,
          automated, and secure application. With clear environment separation and monitoring,
          we achieved faster deployments, better testing discipline, and high confidence in
          production changes—all while remaining budget-conscious.
        </p>
      </section>
       {/* Download PDF */}
       {/*<section className={styles.block} style={{ textAlign: "center" }}>
        <a
          href="/pdfs/wordpress-modernization.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.downloadBtn}
        >
          📄 Download Full PDF
        </a>
      </section>*/}

      {/* CTA */}
      <section className={styles.ctaBlock}>
        <h2>
          Interested in <span className={styles.gradientText}>similar results</span>?
        </h2>
        <p>
          Let’s discuss how Nerdience can transform your digital infrastructure
          with modern solutions.
        </p>
        <Link href="/contactus?tab=enquiry" className={styles.ctaButton}>
          Contact Us →
        </Link>
      </section>
    </article>
  );
}

export default function CaseStudyPage() {
  return (
    <div className="mx-auto max-w-none font-poppins">
      <Navbar />
      {/* Push content under the navbar (matches what we did on policy/terms pages) */}
      <main className="pt-28 md:pt-32">
        <CaseStudyBody />
        <ScrollButton />
      </main>
      <Footer />
    </div>
  );
}
