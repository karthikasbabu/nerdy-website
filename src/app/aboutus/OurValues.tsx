'use client';

import React from 'react';
import '@/styles/OurValues.css'; // import extracted styles

const coreValues = [
  {
    title: 'Integrity First',
    description:
      'We uphold honesty, transparency, and accountability in everything we do building lasting relationships rooted in trust and respect.',
  },
  {
    title: 'Relentless Excellence',
    description:
      'We hold ourselves to the highest standards, constantly refining our processes and outcomes to deliver best-in-class performance.',
  },
  {
    title: 'Client Obsession',
    description:
      'Our clients success is our success. We go beyond expectations to deliver solutions that solve real business challenges and create measurable value.',
  },
  {
    title: 'Empowered Teams',
    description:
      'We foster a collaborative, inclusive culture where every individual is encouraged to lead, contribute, and grow without rigid hierarchies.',
  },
  {
    title: 'Innovation with Purpose',
    description:
      'We embrace change and pursue cutting-edge technologies not for novelty, but to create meaningful, impactful outcomes for our clients and communities.',
  },
  {
    title: 'Mutual Respect',
    description:
      'We believe in the power of diversity and empathy - creating a workplace where ideas thrive, and every voice is heard.',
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
