"use client";
import { useRouter } from "next/navigation";
import React from "react";
import styles from '../../styles/CaseStudies.module.css';
 
const CaseStudiesComingSoon = () => {
const router = useRouter();
 
const handleEnquireClick = () => {
router.push("/contactus?tab=enquiry");
};
 
return (
<section className={styles.container}>
<h1 className={styles.title}>
Case Studies Coming Soon
</h1>
 
<p className={styles.description}>
We're preparing an in-depth showcase of our best work — highlighting how we transformed real-world challenges into powerful digital solutions.
Stay tuned as we put the final touches on inspiring stories of innovation and impact.
</p>
 
<p className={styles.subtext}>
Launching shortly...
</p>
 
<button className={styles.button} onClick={handleEnquireClick}>
Enquire Now
</button>
</section>
);
};
 
export default CaseStudiesComingSoon;