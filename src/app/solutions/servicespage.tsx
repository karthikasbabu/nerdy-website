import React from "react";
import Image from "next/image";
import "../../styles/ServicesPage.css"; // Ensure the CSS file path is correct
import cloudImg from "../../images/cloud_image.jpg";
import dataImg from "../../images/Data_ai.jpg";
import digitalImg from "../../images/Digital_products.jpg";

const ServicesPage: React.FC = () => {
  return (
    <div className="services-page">
      <section className="service-section">
        <div className="text-container">
          <h2>Cloud Platforms & Managed Services</h2>
          <ul>
            <li>
              <p className="intro-text">
                Unlock unparalleled efficiency and innovation across your organization. We specialize in designing, developing, and delivering end-to-end tech solutions tailored to your business goals. Our comprehensive services include
              </p>
            </li>
        
          </ul>
        </div>
        <div className="image-container">
          <Image src={cloudImg} alt="Cloud Platforms" layout="responsive" />
        </div>
      </section>

      <section className="">
        <div className="text-container">
         
        <ul className="second-text">
          <li>
          <b>Diverse X-Ops Implementations:</b> From DevOps to SecOps, FinOps to GitOps, and DataOps, we streamline your operations, enhance security, optimize costs, and accelerate development cycles.
        
      </li>
      <li>
        
          <b>Expert Managed Services:</b> Focus on your core business while we proactively manage your IT infrastructure, ensuring peak performance and reliability.
      
      </li>
      <li>
        
          <b>Robust Cloud Services:</b> Leverage scalable and secure cloud platforms with our strategic guidance and hands-on implementation.
      
      </li>
    </ul>
        </div>
      </section>

      <section className="service-section">
        <div className="image-container">
          <Image src={dataImg} alt="Data & AI" layout="responsive" />
        </div>
        <div className="text-container">
          <h2>Data & AI: Unlock Your Business Potential</h2>
          <ul>
          <li>
              <p className="intro-text">
              Transform raw data into actionable insights and intelligent automation. Our Data & AI solutions empower you to make smarter decisions, drive innovation, and gain a competitive edge
              </p>
            </li>
            
          </ul>

        </div>
      </section>

      <section className="">
        <div className="text-container">
          <ul className="second-text">
  <li>
    <b>Data Lakes & Business Intelligence (BI):</b> Centralize and analyze your data from every source. We build robust data lakes and intuitive BI dashboards that provide real-time visibility and strategic foresight.
  </li>
  <li>
    <b>Artificial Intelligence (AI) & Machine Learning (ML):</b> Harness the power of intelligent automation. From predictive analytics and recommendation engines to advanced computer vision and natural language processing, we develop custom AI/ML solutions that solve your unique business challenges.
  </li>
</ul>

        </div>
      </section>

      
      <section className="service-section">
        <div className="text-container">
          <h2>Digital Product Development & Consulting: From Concept to Impact</h2>
          <ul>
            <li>
              <p className="intro-text">
              Bring your innovative ideas to life and create exceptional digital experiences. We partner with you at every stage, offering end-to-end services to design, build, and optimize cutting-edge digital products that drive engagement and achieve your business objectives
              </p>
            </li>
          </ul>
        </div>
        <div className="image-container">
          <Image src={digitalImg} alt="Digital Products" layout="responsive" />
        </div>
        
      </section>
      <section className="">
        <div className="text-container">
          <ul>
          <li>
              <p className="sub-text">
              Our Core Digital Product Offerings
              </p>
            </li>
              <li><p className="sub-text">
             
              <span>Consulting Services</span>
              </p>
              </li>
              <ul className="second-text">
              <li><b>Platform Engineering:</b> Build robust, scalable, and resilient digital foundations. We help you design, implement, and optimize your underlying platforms for peak performance and future growth.</li><br></br>
<li><b>CI/CD & Developer Experiences:</b> Accelerate your development cycles and empower your teams. We streamline continuous integration, delivery, and deployment, fostering efficient and enjoyable developer workflows.</li><br></br>
<li><b>Rollout Strategy:</b> Ensure a smooth and successful launch. We craft comprehensive go-to-market and deployment strategies, minimizing risks and maximizing adoption for your new products.</li>
<li><b>Observability:</b> Gain deep insights into your product&apos;s health and performance. We implement advanced monitoring, logging, and tracing solutions to proactively identify issues and optimize user experiences.</li>
<li><b>Application Modernization:</b> Future-proof your existing applications. We transform legacy systems into agile, high-performing, and cloud-native solutions, extending their lifespan and unlocking new capabilities.</li>
              </ul>

              <li><p className="sub-text"><br></br>
             
             <span>Web Applications</span>
             </p>
             </li>
             <ul className="second-text">
             <li>Craft intuitive, high-performance web applications that engage users and deliver seamless experiences across all devices.</li><br></br>
             </ul>

             <li><p className="sub-text">
             
             <span>Mobile Applications</span>
             </p>
             </li>
             <ul className="second-text">
             <li>Develop native iOS and Android apps, or cross-platform solutions, that provide exceptional user experiences and expand your reach.</li><br></br>
             </ul>

             <li><p className="sub-text">
             
             <span>Content Management Systems (CMS)</span>
             </p>
             </li>
             <ul className="second-text">
             <li>Implement and customize powerful CMS solutions that empower you to manage your digital content with ease and flexibility.</li><br></br>
             </ul>

             <li><p className="sub-text">
             
             <span>Automations</span>
             </p>
             </li>
             <ul className="second-text">
             <li>Streamline your business processes with intelligent automation solutions, boosting efficiency and reducing manual effort.</li><br></br>
             </ul>

             <li><p className="sub-text">
             
             <span>E-commerce Solutions
             </span>
             </p>
             </li>
             <ul className="second-text">
             <li>Build robust and secure online stores that drive sales, enhance customer journeys, and scale with your business growth.</li><br></br>
             </ul>


          </ul>
        </div>
      </section>
    </div>

    
  );
};

export default ServicesPage;
