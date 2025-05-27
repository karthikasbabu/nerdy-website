'use client';

import React, { useState, useEffect } from 'react';
import backgroundImage from '@/images/subcontent.png';
import '@/styles/SubContent.css';

const blocks = {
  textRight1: (
    <>
      <h3 className="support-text">24x7</h3>
      <h3 className="support-text">Support</h3>
    </>
  ),
  textRight2: (
    <>
      <h3 className="support-text">100%</h3>
      <h3 className="support-text">Professional</h3>
    </>
  ),
};

const AboutHighlight: React.FC = () => {
  const [currentBlock, setCurrentBlock] = useState<'textRight1' | 'textRight2'>('textRight1');
  const [animatingOut, setAnimatingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatingOut(true);
      setTimeout(() => {
        setCurrentBlock(currentBlock === 'textRight1' ? 'textRight2' : 'textRight1');
        setAnimatingOut(false);
      }, 600); // Must match CSS animation duration for out animation
    }, 3000); // Show each block for 3s

    return () => clearTimeout(timer);
  }, [currentBlock]);

  return (
    <section
      className="about-highlight-section"
      style={{ backgroundImage: `url(${backgroundImage.src})` }}
    >
      <div className="overlay"></div>

      <div className="highlight-content">
        <div className="text-left">
          <h2 className="highlight-title">
            Solving Tomorrow’s <br /> Problem Today
          </h2>
          <p className="highlight-description">
            Site Reliability Engineering (SRE) and Cloud platforms are closely related. <br />
            SRE practices and principles are often implemented in cloud environments.
          </p>
        </div>

        <div className="right-container">
          <div
            className={`text-block ${
              animatingOut ? 'animated-out' : 'animated-in'
            }`}
          >
            {blocks[currentBlock]}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHighlight;
