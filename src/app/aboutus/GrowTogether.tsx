"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import growImage from "@/images/growtogether.jpg";
import styles from "@/styles/GrowTogetherSection.module.css";


const GrowTogetherSection = () => {
  const router = useRouter();

  const handleNavigation = () => {
    router.push("/join");
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Text Section */}
        <div className={styles.textSection}>
          <h2 className={styles.heading}>
            Let’s Grow <br /> Together!
          </h2>

          <p className={styles.paragraph}>
            At Nerdience, we are all about creating a habitat that lets you grow stronger roots and larger branches. Together let’s make a fruitful journey!
          </p>

          <button onClick={handleNavigation} className={styles.button}>
            Explore opportunities
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Image Section */}
        <div className={styles.imageSection}>
          <Image
            src={growImage}
            alt="Happy team member"
            width={240}
            height={360}
            className={styles.image}
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default GrowTogetherSection;
