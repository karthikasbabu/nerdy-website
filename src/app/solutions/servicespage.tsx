import React from "react";
import Image from "next/image";
import "../../styles/ServicesPage.css"; // Ensure the CSS file path is correct
import serviceImg from "../../images/serviceImage.jpg"; // Static import for the image

const ServicesPage: React.FC = () => {
  return (
    <div className="services-page">
      <section className="service-section">
        <div className="text-container">
          <h2>Cloud Platforms & Managed Services</h2>
          <ul>
            <li>
              <span>X OPS</span>
              <span className="arrow">&rarr;</span>
            </li>
            <li>
              <span>X Cloud</span>
              <span className="arrow">&rarr;</span>
            </li>
          </ul>
          <a href="#">Explore Cloud Platforms & Managed Services</a>
        </div>
        <div className="image-container">
          <Image src={serviceImg} alt="Cloud Platforms" layout="responsive" />
        </div>
      </section>

      <section className="service-section">
        <div className="image-container">
          <Image src={serviceImg} alt="Data & AI" layout="responsive" />
        </div>
        <div className="text-container">
          <h2>Data & AI</h2>
          <ul>
            <li>
              <span>Data Lake BI</span>
              <span className="arrow">&rarr;</span>
            </li>
            <li>
              <span>AI & ML</span>
              <span className="arrow">&rarr;</span>
            </li>
          </ul>
          <a href="#">Explore Data & AI</a>
        </div>
      </section>

      <section className="service-section">
        <div className="text-container">
          <h2>Digital Products</h2>
          <ul>
            <li className="parent-item">
  <span>Consulting Services</span>
  <span className="arrow">&rarr;</span>
  <ul className="nested-list">
    <li><span>Platform Engineering</span><span className="arrow">&rarr;</span></li>
    <li><span>CI/CD & Dev Experiences</span><span className="arrow">&rarr;</span></li>
    <li><span>Roll out Strategy</span><span className="arrow">&rarr;</span></li>
    <li><span>Observability</span><span className="arrow">&rarr;</span></li>
    <li><span>Application Modernization</span><span className="arrow">&rarr;</span></li>
  </ul>
</li>
            <li>
              <span>Web Applications</span>
              <span className="arrow">&rarr;</span>
            </li>
            <li>
              <span>Mobile Applications</span>
              <span className="arrow">&rarr;</span>
            </li>
            <li>
              <span>CMS</span>
              <span className="arrow">&rarr;</span>
            </li>
            <li>
              <span>Automations</span>
              <span className="arrow">&rarr;</span>
            </li>
            <li>
              <span>Ecommerce Solution</span>
              <span className="arrow">&rarr;</span>
            </li>
           


          </ul>
          <a href="#">Explore Digital Products</a>
        </div>
        <div className="image-container">
          <Image src={serviceImg} alt="Digital Products" layout="responsive" />
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
