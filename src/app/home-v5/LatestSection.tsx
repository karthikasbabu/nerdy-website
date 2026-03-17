"use client";
import React from "react";
import { ArrowRight } from "lucide-react";

const items = [
  {
    type: "Case Study",
    title: "Revolutionizing Fintech with AI-Driven Security",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
  },
  {
    type: "Blog",
    title: "The Future of Web3 and Decentralized Systems",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80"
  },
  {
    type: "Case Study",
    title: "Scalable Cloud Architecture for Global Retail",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
  }
];

const LatestSection: React.FC = () => {
  return (
    <section className="section-container">
      <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <span className="section-tag">Insights</span>
          <h2 className="section-title">Latest from <br /> the Frontier</h2>
        </div>
        <button style={{ color: '#FFD422', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600 }}>
          View All <ArrowRight size={20} />
        </button>
      </div>

      <div className="latest-grid">
        {items.map((item, idx) => (
          <div key={idx} className="post-card">
            <div className="post-img">
              <img 
                src={item.image} 
                alt={item.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} 
              />
            </div>
            <span style={{ color: '#FFD422', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>
              {item.type}
            </span>
            <h3 className="post-title" style={{ marginTop: '10px' }}>{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestSection;
