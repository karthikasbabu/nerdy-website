'use client';

import React, { useState, useEffect } from 'react';
import backgroundImage from '@/images/subcontent.png';
import '@/styles/SubContent.css';


const AboutHighlight: React.FC = () => {
  

  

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

        
      </div>
    </section>
  );
};

export default AboutHighlight;
