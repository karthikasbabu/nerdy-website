"use client";
import React, { Suspense } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../../styles/PrivacyPolicy.css";
import ScrollButton from "../ScrollButton";

function PrivacyContent() {
  return (
    <section className="privacy-page">
      <div className="container">
        <h1 className="page-title">Privacy Policy</h1>
        <p className="effective-date">Effective Date: 30.05.2025 | Version: 1.0</p>

        <p>
          At <b>Nerdience Technologies Private Limited</b>,
          your privacy is important to us. We are committed to respecting and
          protecting the personal information of our clients, partners, and
          website visitors. This Privacy Policy outlines how we collect, use,
          disclose, and safeguard your data in connection with our services and
          platforms.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          We collect both personal and non-personal information through various
          channels including our website, communications, and client engagements.
        </p>
        <ul>
          <li>
            <b>Personal Information</b>: Full name, email address, contact number,
            company details, mailing address, IP address, and voluntarily
            provided info.
          </li>
          <li>
            <b>Non-Personal Information</b>: Browser type, device info, OS,
            general location, and website usage data.
          </li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>Provide and manage IT services and solutions</li>
          <li>Respond to inquiries and support requests</li>
          <li>Improve our website, products, and experience</li>
          <li>
            Send updates, newsletters, or marketing communications (with consent)
          </li>
          <li>Process job applications and recruitment</li>
          <li>Comply with legal obligations</li>
        </ul>

        <h2>3. Sharing and Disclosure</h2>
        <p>
          We never sell your personal data. We may share data only with trusted
          service providers, to comply with legal requirements, or during
          mergers/acquisitions.
        </p>

        <h2>4. Data Security</h2>
        <p>
          We use secure servers, encryption, role-based access, and audits to
          safeguard data. However, no online transmission is 100% secure.
        </p>

        <h2>5. Your Rights</h2>
        <ul>
          <li>Access, correct, or update your data</li>
          <li>Withdraw consent for processing</li>
          <li>Request deletion (where legally allowed)</li>
        </ul>
        <p>
          <b>Contact us at </b>
          <a href="mailto:info@nerdience.com">info@nerdience.com</a> to
          exercise these rights.
        </p>

        <h2>6. Cookies and Tracking</h2>
        <p>
          Our website uses cookies and similar technologies. You can manage
          preferences via browser settings.
        </p>

        <h2>7. Third-Party Links</h2>
        <p>
          We are not responsible for the privacy practices of third-party sites
          linked from our website.
        </p>

        <h2>8. Children’s Privacy</h2>
        <p>
          We do not knowingly collect information from individuals under 16. If
          such data is identified, it will be deleted.
        </p>

        <h2>9. International Data Transfers</h2>
        <p>
          By using our services outside India, you consent to the transfer and
          processing of your information in countries where we or providers
          operate.
        </p>

        <h2>10. Updates to This Policy</h2>
        <p>
          We may update this policy periodically. Updates will be posted here
          with a new effective date.
        </p>

        <h2>11. Contact Us</h2>
        <p>
          Nerdience Technologies Private Limited <br />
          Level 2, Abad Nucleus, Maradu, Cochin, Kerala <br />
          Email:
          <a href="mailto:info@nerdience.com">info@nerdience.com</a> <br />
          Phone:  
          <a href="tel:+91 7736774080">+91 7736774080</a> <br />
          Website:
          <a href="https://www.nerdience.com" target="_blank">
            www.nerdience.com
          </a>
        </p>
      </div>
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-none max-md:max-w-[991px] max-sm:max-w-screen-sm font-poppins">
      <Navbar />
      <main className="pt-28 md:pt-32">
  <Suspense fallback={<div>Loading...</div>}>
    <PrivacyContent />
  </Suspense>
  <ScrollButton/>
</main>
      <Footer />
    </div>
  );
}
