"use client";
import '@/styles/OurStorySection.css';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

// Import images
import missionImage from '@/images/mission.png';
import visionImage from '@/images/vision.png';
import valuesImage from '@/images/values.png'; // Add the third image

const OurStory = () => {
  return (
    <section className="our-story-section">
      <div className="content-container">
        <h2 className="heading">Our Story</h2>
        <p className="description">
          Nerdience is a future-forward IT solutions company that bridges intelligence with innovation. From startups to enterprises, we help organizations transform digitally through cutting-edge technologies, seamless cloud solutions, AI-driven insights, and product engineering.
        </p>
        <p className="description">
          Founded by passionate technologists, Nerdience is driven by one mission — to turn complex challenges into scalable, elegant solutions. With a global presence and a commitment to quality, we’re proud to be the tech force behind some of tomorrow’s most impactful platforms.
        </p>

        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          <SwiperSlide>
            <div className="card">
              <Image src={missionImage} alt="Our Mission" className="card-image" />
              <h3 className="card-heading">Our Mission</h3>
              <p className="card-description">
                To empower our clients' success by consistently delivering exceptional, reliable solutions and services, fostered by a culture of integrity, continuous improvement, and mutual respect within an empowered team.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="card">
              <Image src={visionImage} alt="Our Vision" className="card-image" />
              <h3 className="card-heading">Our Vision</h3>
              <p className="card-description">
                To be recognized as the leading and most trusted partner in our industry, setting the benchmark for reliability, innovation, and client success.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="card">
              <Image src={valuesImage} alt="Our Values" className="card-image" />
              <h3 className="card-heading">Our Values</h3>
              <p className="card-description">
                Integrity, trust, client-centric excellence, industry leadership, mutual respect, and an empowered team committed to excellence.
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default OurStory;
