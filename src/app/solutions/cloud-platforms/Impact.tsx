"use client";
import React from "react";

const Impact = () => {
  return (
    <section className="impactSection">
      <h2>Our Impact</h2>
      <div className="impactCards">
        <div className="impactCard">
          <img src="/images/impact1.jpg" alt="Impact 1" />
          <p>What will happen to the future of cloud?</p>
        </div>
        <div className="impactCard">
          <img src="/images/impact2.jpg" alt="Impact 2" />
          <p>Driving innovation with future-ready strategies.</p>
        </div>
        <div className="impactCard">
          <img src="/images/impact3.jpg" alt="Impact 3" />
          <p>Shaping automation & AI-driven cloud solutions.</p>
        </div>
      </div>
      <a href="/case-studies" className="viewMore">
        View More →
      </a>
    </section>
  );
};

export default Impact;
