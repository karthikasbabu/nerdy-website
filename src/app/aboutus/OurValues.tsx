'use client';

import React from 'react';
import '@/styles/OurValues.css'; // import extracted styles

const coreValues = [
  {
    title: 'Integrity and Trust',
    description:
      'We are dedicated to understanding and exceeding client expectations, prioritizing exceptional service delivery and achieving maximum client satisfaction in every endeavor.',
  },
  {
    title: 'Client-Centric Excellence',
    description:
      'We are dedicated to understanding and exceeding client expectations, prioritizing exceptional service delivery and achieving maximum client satisfaction in every endeavor.',
  },
  {
    title: 'Industry Leadership',
    description:
      'We strive to be innovators and trendsetters, setting high standards and pioneering advancements within our field for the benefit of our peers and the broader industry.',
  },
  {
    title: 'Commitment to Excellence',
    description:
      'We are driven by a relentless pursuit of continuous improvement and innovation, aiming for the highest standards of quality and performance in every aspect of our work.',
  },
  {
    title: 'Mutual Respect',
    description:
      'We foster an environment of mutual respect and trust, treating all individuals with dignity and ensuring professional and considerate interactions at all levels.',
  },
  {
    title: 'Empowered Team',
    description:
      'We recognize that our people are our most valuable asset. We are committed to supporting our colleagues, fostering a collaborative and inclusive culture, and empowering individuals to contribute their best without rigid hierarchical barriers.',
  },
];

const CoreValuesSection = () => {
  return (
    <section className="core-values-section">
      <div className="core-values-container">
        <h2 className="core-values-title">Our Core Values</h2>
        <div className="core-values-grid">
          {coreValues.map((value, index) => (
            <div
  key={index}
 className="core-values-card"

>

              <h3 className="text-xl font-semibold text-black mb-3">{value.title}</h3>
              <p className="text-gray-800">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValuesSection;
