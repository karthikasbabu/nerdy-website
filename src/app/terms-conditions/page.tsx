"use client";
import React, { Suspense } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../../styles/TermsConditions.css";
import ScrollButton from "../ScrollButton";

function TermsContent() {
  return (
    <section className="terms-page">
      <div className="container">
        <h1 className="page-title">Terms & Conditions</h1>
        <p className="effective-date">Effective Date: 30.05.2025 | Version: 1.0</p>


        <p>
          These General Terms and Conditions govern the provision of IT solutions
          and consulting services by, 
          <b>Nerdience Technologies Private Limited</b>, a company incorporated under the
          laws of India, with its principal office at Abad, Maradu, Cochin, Kerala
           to its clients.
        </p>

        <h2>1. Scope of Services</h2>
        <p>Nerdience provides a wide range of technology services including, but not limited to:</p>
        <ul>
          <li>Software development</li>
          <li>IT consulting</li>
          <li>Infrastructure setup</li>
          <li>Cloud services</li>
          <li>Cybersecurity solutions</li>
          <li>Technical support</li>
          <li>Digital transformation consulting</li>
        </ul>
        <p>
          Specific engagements will be defined in a mutually agreed Statement of Work (SOW),
          proposal, or service agreement. All such engagements are governed by these Terms.
        </p>

        <h2>2. Engagement and Service Delivery</h2>
        <ul>
          <li>Service delivery begins upon written acceptance of an SOW or proposal.</li>
          <li>Clients must provide timely access to personnel, systems, and information.</li>
          <li>We are responsible only for services listed in the SOW/Agreement.</li>
          <li>All delivery timelines are indicative unless explicitly stated as binding.</li>
        </ul>

        <h2>3. Fees and Payment Terms</h2>
        <ul>
          <li>Fees will be specified in the relevant SOW or proposal.</li>
          <li>Invoices are payable within 15/30 days unless otherwise agreed.</li>
          <li>Delayed payments may accrue interest at 1.5% per month or the maximum allowed by law.</li>
        </ul>

        <h2>4. Confidentiality</h2>
        <p>
          Both parties agree to maintain the confidentiality of all proprietary or confidential
          information disclosed during the engagement. Confidential Information excludes publicly
          available or independently developed information.
        </p>

        <h2>5. Intellectual Property</h2>
        <ul>
          <li>Each party retains ownership of pre-existing intellectual property.</li>
          <li>All IP created during a paid engagement is transferred to the Client upon full payment.</li>
          <li>Nerdience may reuse non-identifiable methods, templates, and expertise.</li>
        </ul>

        <h2>6. Warranties and Disclaimers</h2>
        <p>
          We warrant that services will be delivered with reasonable skill and care. Except as
          expressly stated, services are provided without warranties of merchantability or
          fitness for a particular purpose.
        </p>

        <h2>7. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, Nerdience shall not be liable for indirect,
          incidental, or consequential damages. Our total liability shall not exceed the total
          amount paid by the Client for the specific service.
        </p>

        <h2>8. Term and Termination</h2>
        <ul>
          <li>Either party may terminate by giving 30 days’ written notice.</li>
          <li>Immediate termination is allowed in case of material breach.</li>
          <li>Client must pay for all services rendered up to termination.</li>
        </ul>

        <h2>9. Data Protection and Security</h2>
        <p>
          Nerdience will implement reasonable technical and organizational measures to safeguard
          data. The Client is responsible for compliance with applicable data protection laws,
          including GDPR and CCPA.
        </p>

        <h2>10. Governing Law and Dispute Resolution</h2>
        <p>
          These Terms are governed by the laws of the Republic of India. Disputes will first be
          resolved through negotiation, failing which they will be subject to arbitration or the
          courts of Cochin, Kerala.
        </p>

        <h2>11. Miscellaneous</h2>
        <ul>
          <li>Nerdience may revise these Terms periodically, with updates posted online.</li>
          <li>No waiver of rights shall be deemed a waiver of future rights.</li>
          <li>If any provision is invalid, the rest of the Terms remain in effect.</li>
        </ul>

        <h2>Contact Information</h2>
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
};

export default function TermsConditions() {
    return (
      <div className="mx-auto max-w-none max-md:max-w-[991px] max-sm:max-w-screen-sm font-poppins">
        <Navbar />
        <main className="pt-28 md:pt-32">
  <Suspense fallback={<div>Loading...</div>}>
            <TermsContent />
          </Suspense>
          <ScrollButton />
        </main>
        <Footer />
      </div>
    );
  }
