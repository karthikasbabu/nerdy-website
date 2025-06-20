'use client';

import React from 'react';
import Link from 'next/link';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Privacy Policy</h1>
      <p className="text-sm text-gray-600">Effective Date: 30.05.2025</p>
      <p className="text-sm text-gray-600">Version: 1.0</p>
      <p className="mt-4">
        At Nerdience Technologies Private Limited ("we", "our", or "us"), your privacy is important to us. We are
        committed to respecting and protecting the personal information of our clients, partners, and website visitors.
        This Privacy Policy outlines how we collect, use, disclose, and safeguard your data in connection with our
        services and platforms.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Information We Collect</h2>
      <p className="mb-2">We collect both personal and non-personal information through various channels including, but not limited to, our website, communications, and client engagements.</p>
      <h3 className="text-lg font-medium mb-1">Personal Information May Include:</h3>
      <ul className="list-disc ml-6">
        <li>Full name</li>
        <li>Email address</li>
        <li>Contact number</li>
        <li>Company name and designation</li>
        <li>Mailing address</li>
        <li>IP address</li>
        <li>Any other information voluntarily provided</li>
      </ul>

      <h3 className="text-lg font-medium mt-4 mb-1">Non-Personal Information May Include:</h3>
      <ul className="list-disc ml-6">
        <li>Browser type and version</li>
        <li>Device information</li>
        <li>Operating system</li>
        <li>Geographic location (limited to general area)</li>
        <li>Website usage data (pages visited, time spent, navigation paths)</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. How We Use Your Information</h2>
      <ul className="list-disc ml-6">
        <li>Provide and manage our IT services and solutions</li>
        <li>Respond to inquiries and support requests</li>
        <li>Improve our website, products, and customer experience</li>
        <li>Send company updates, newsletters, or marketing communications (with your consent)</li>
        <li>Process job applications and manage recruitment</li>
        <li>Comply with legal and regulatory obligations</li>
      </ul>

      {/* Add more sections similarly */}

      <h2 className="text-xl font-semibold mt-6 mb-2">11. Contact Us</h2>
      <p>If you have any questions or concerns about this Privacy Policy or our data handling practices, please contact us:</p>
      <p>
        Nerdience Technologies Private Limited<br />
        Level 2, Abad Nucleus, Maradu, Cochin, Kerala.<br />
        Email: <a href="mailto:privacy@nerdience.com" className="text-blue-600 underline">privacy@nerdience.com</a><br />
        Phone: +91 7736774080<br />
        Website: <Link href="http://www.nerdience.com"><a className="text-blue-600 underline">www.nerdience.com</a></Link>
      </p>
    </div>
  );
};

export default PrivacyPolicy;
