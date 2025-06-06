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
            Solving Tomorrow&apos;s <br /> Problem Today
          </h2>
          <p className="highlight-description">
            We don&apos;t just react to challenges; we anticipate them. Our focus is on proactive problem-solving, delivering future-ready solutions that empower your business to thrive in an ever-evolving landscape. We achieve this by providing strategic IT consulting, proactive managed services, and expert cloud and platform engineering. We also specialize in crafting intuitive web and mobile applications and unlocking the power of your data through advanced DataOps, AI, and Machine Learning.
          </p>
        </div>

        
      </div>
    </section>
  );
};

export default AboutHighlight;
