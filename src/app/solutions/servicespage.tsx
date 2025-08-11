"use client";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import "../../styles/ServicesPage.css";

import cloudImg from "../../images/cloud_image.jpg";
import dataImg from "../../images/Data_ai.jpg";
import digitalImg from "../../images/Digital_products.jpg";

const ServicesPage: React.FC = () => {
  const router = useRouter();

  const handleBookConsultation = () => {
    router.push("/contactus?tab=connect");
  };

  return (
    <div className="services-page" data-bg-color="light">
      {/* Cloud Platforms & Managed Services */}
      <section className="service-section" data-bg-color="light">
        <div className="text-container">
          <h2>Cloud Platforms & Managed Services</h2>
          <p className="intro-text">
            Unlock unparalleled efficiency and innovation across your organization. We specialize in designing, developing, and delivering end-to-end tech solutions tailored to your business goals.
          </p>
        </div>
        <div className="image-container">
          <Image src={cloudImg} alt="Cloud Platforms" layout="responsive" />
        </div>
      </section>

      <section>
        <div className="text-container">
          <h3 className="sub-content"><b>Diverse X-Ops Implementations:</b></h3>
          <p>From DevOps to SecOps, FinOps to GitOps, and DataOps, we streamline your operations, enhance security, optimize costs, and accelerate development cycles.</p>

          <h3 className="sub-content"><b>Expert Managed Services:</b></h3>
          <p>Focus on your core business while we proactively manage your IT infrastructure, ensuring peak performance and reliability.</p>

          <h3 className="sub-content"><b>Robust Cloud Services:</b></h3>
          <p>Leverage scalable and secure cloud platforms with our strategic guidance and hands-on implementation.</p>

          <button className="cta-button" onClick={handleBookConsultation}>
          Book a Free Consultation <span className="arrow">→</span>
          </button>
        </div>
      </section>

      {/* Data & AI */}
      <section className="service-section" data-bg-color="light">
        <div className="image-container">
          <Image src={dataImg} alt="Data & AI" layout="responsive" />
        </div>
        <div className="text-container">
          <h2>Data & AI: Unlock Your Business Potential</h2>
          <p className="intro-text">
            Transform raw data into actionable insights and intelligent automation. Our Data & AI solutions empower you to make smarter decisions, drive innovation, and gain a competitive edge.
          </p>
        </div>
      </section>

      <section>
        <div className="text-container">
          <h3 className="sub-content"><b>Data Lakes & Business Intelligence (BI):</b></h3>
          <p>Centralize and analyze your data from every source. We build robust data lakes and intuitive BI dashboards that provide real-time visibility and strategic foresight.</p>

          <h3 className="sub-content"><b>Artificial Intelligence (AI) & Machine Learning (ML):</b></h3>
          <p>Harness the power of intelligent automation. From predictive analytics and recommendation engines to advanced computer vision and natural language processing, we develop custom AI/ML solutions that solve your unique business challenges.</p>

          <button className="cta-button" onClick={handleBookConsultation}>
          Book a Free Consultation <span className="arrow">→</span>
          </button>
        </div>
      </section>

      {/* Digital Product Development & Consulting */}
      <section className="service-section" data-bg-color="light">
        <div className="text-container">
          <h2>Digital Product Development & Consulting: From Concept to Impact</h2>
          <p className="intro-text">
            Bring your innovative ideas to life and create exceptional digital experiences. We partner with you at every stage, offering end-to-end services to design, build, and optimize cutting-edge digital products that drive engagement and achieve your business objectives.
          </p>
        </div>
        <div className="image-container">
          <Image src={digitalImg} alt="Digital products" layout="responsive" />
        </div>
      </section>

      <section>
        <div className="text-container">
          <h2 className="subheading1">Our Core Digital Product Offerings</h2>
          <h2 className="sub-heading">Consulting Services</h2>

          <h3 className="sub-content"><b>Platform Engineering:</b></h3>
          <p>Build robust, scalable, and resilient digital foundations. We help you design, implement, and optimize your underlying platforms for peak performance and future growth.</p>

          <h3 className="sub-content"><b>CI/CD & Developer Experiences:</b></h3>
          <p>Accelerate your development cycles and empower your teams. We streamline continuous integration, delivery, and deployment, fostering efficient and enjoyable developer workflows.</p>

          <h3 className="sub-content"><b>Rollout Strategy:</b></h3>
          <p>Ensure a smooth and successful launch. We craft comprehensive go-to-market and deployment strategies, minimizing risks and maximizing adoption for your new products.</p>

          <h3 className="sub-content"><b>Observability:</b></h3>
          <p>Gain deep insights into your product&apos;s health and performance. We implement advanced monitoring, logging, and tracing solutions to proactively identify issues and optimize user experiences.</p>

          <h3 className="sub-content"><b>Application Modernization:</b></h3>
          <p>Future-proof your existing applications. We transform legacy systems into agile, high-performing, and cloud-native solutions, extending their lifespan and unlocking new capabilities.</p>

          <div className="sub-heading1">
            <h2 className="sub-heading">Web Applications</h2>
            <p>Craft intuitive, high-performance web applications that engage users and deliver seamless experiences across all devices.</p>
          </div>

          <div className="sub-heading1">
            <h2 className="sub-heading">Mobile Applications</h2>
            <p>Develop native iOS and Android apps, or cross-platform solutions, that provide exceptional user experiences and expand your reach.</p>
          </div>

          <div className="sub-heading1">
            <h2 className="sub-heading">Content Management Systems (CMS)</h2>
            <p>Implement and customize powerful CMS solutions that empower you to manage your digital content with ease and flexibility.</p>
          </div>

          <div className="sub-heading1">
            <h2 className="sub-heading">Automations</h2>
            <p>Streamline your business processes with intelligent automation solutions, boosting efficiency and reducing manual effort.</p>
          </div>

          <div className="sub-heading1">
            <h2 className="sub-heading">E-commerce Solutions</h2>
            <p>Build robust and secure online stores that drive sales, enhance customer journeys, and scale with your business growth.</p>
          </div>

          <button className="cta-button" onClick={handleBookConsultation}>
            Book a Free Consultation <span className="arrow">→</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
