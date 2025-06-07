'use client';

import { useState, useEffect } from "react";
import "@/styles/OurStorySection.css";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import missionImage from "@/images/mission.png";
import visionImage from "@/images/vision.png";
import valuesImage from "@/images/values.png";

const OurStory: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    // Function to update state based on window width
    const handleResize = () => setIsMobile(window.innerWidth < 480);

    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="our-story-section">
      <div id="story" className="content-container">
        <h2 className="heading">Our Story</h2>
        <p className="description">
          Nerdience is a future-forward IT solutions company that bridges intelligence with innovation. We empower organizations, from startups to large enterprises, to achieve digital transformation. We do this by leveraging cutting-edge technologies, seamless cloud solutions, AI-driven insights, and expert product engineering.
        </p>
        <p className="description">
          Founded by passionate technologists right here in Kerala, India, Nerdience is driven by one core mission: to turn complex challenges into scalable, elegant solutions. With a growing global presence and an unwavering commitment to quality, we&apos;re proud to be the tech force behind some of tomorrow&apos;s most impactful platforms.
        </p>

        {isMobile ? (
          // Mobile: Show single cards one by one (Mission, Vision, Values)
          <Swiper
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            modules={[Autoplay]}
          >
            <SwiperSlide>
              <div className="card" style={{ width: "100%" }}>
                <Image src={missionImage} alt="Our Mission" className="card-image" />
                <h3 className="card-heading">Our Mission</h3>
                <p className="card-description">
                  To empower our clients success by consistently delivering exceptional, reliable solutions and services, fostered by a culture of integrity, continuous improvement, and mutual respect within an empowered team.

                </p>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="card" style={{ width: "100%" }}>
                <Image src={visionImage} alt="Our Vision" className="card-image" />
                <h3 className="card-heading">Our Vision</h3>
                <p className="card-description">
                  To be recognized as the leading and most trusted partner in our industry, setting the benchmark for reliability, innovation, and client success.
                </p>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="card horizontal-card" style={{ width: "100%" }}>
                <Image src={valuesImage} alt="Our Values" className="horizontal-card-image" />
                <div className="horizontal-card-content">
                  <h3 className="card-heading">Our Values</h3>
                  <ul className="card-list two-columns">
                    <li>Integrity First</li>
                    <li>Relentless Excellence</li>
                    <li>Client Obsession</li>
                    <li>Empowered Teams</li>
                    <li>Innovation with Purpose</li>
                    <li>Mutual Respect</li>
                  </ul>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        ) : (
          // Desktop and tablet: Show Mission + Vision combined slide, then Values slide
          <Swiper
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            modules={[Autoplay]}
          >
            <SwiperSlide>
              <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
                <div className="card" style={{ width: "50%" }}>
                  <Image src={missionImage} alt="Our Mission" className="card-image" />
                  <h3 className="card-heading">Our Mission</h3>
                  <p className="card-description">
                    To empower our clients success by consistently delivering exceptional, reliable solutions and services, fostered by a culture of integrity, continuous improvement, and mutual respect within an empowered team.
                  </p>
                </div>
                <div className="card" style={{ width: "50%" }}>
                  <Image src={visionImage} alt="Our Vision" className="card-image" />
                  <h3 className="card-heading">Our Vision</h3>
                  <p className="card-description">
                    To be recognized as the leading and most trusted partner in our industry, setting the benchmark for reliability, innovation, and client success.
                  </p>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="card horizontal-card" style={{ width: "100%" }}>
                <Image src={valuesImage} alt="Our Values" className="horizontal-card-image" />
                <div className="horizontal-card-content">
                  <h3 className="card-heading">Our Values</h3>
                  <ul className="card-list two-columns">
                    <li>Integrity First</li>
                    <li>Relentless Excellence</li>
                    <li>Client Obsession</li>
                    <li>Empowered Teams</li>
                    <li>Innovation with Purpose</li>
                    <li>Mutual Respect</li>
                  </ul>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default OurStory;
