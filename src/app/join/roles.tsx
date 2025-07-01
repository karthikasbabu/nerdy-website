'use client';
import React, { useEffect, useState } from "react";
import "../../styles/roles.css";

const Roles = () => {
  const [currentPath, setCurrentPath] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentPath(window.location.pathname);
    }
  }, []);

  const jobDetails = [
    {
      title: "Service Manager",
      location: "Hybrid",
      type: "Full-Time",
      experience: "6+ years",
    },
    {
      title: "Platform Engineer",
      location: "Hybrid",
      type: "Full-Time",
      experience: "10+ years",
    },
    {
      title: "Senior Solutions Architect",
      location: "Hybrid",
      type: "Full-Time",
      experience: "12+ years",
    },
    {
      title: "Senior Site Reliability Engineer",
      location: "Hybrid",
      type: "Full-Time",
      experience: "8+ years",
    },
  ];

  return (
    <div id="roles" className="container" key={currentPath}>
      <h1 className="heading">Open Positions</h1>
      <div className="grid">
        {jobDetails.map((job, index) => {
          const subject = encodeURIComponent(`Application for ${job.title}`);
          const body = encodeURIComponent(
            `Dear HR,\n\nI would like to apply for the position of ${job.title}. Please find my details attached.\n\nBest regards,\n[Your Name]`
          );
          const mailtoLink = `mailto:hr@nerdience.com?subject=${subject}&body=${body}`;

          return (
            <div key={index} className="card">
              <h2 className="title">{job.title}</h2>
              <p>Location: {job.location}</p>
              <p>Type: {job.type}</p>
              <p>Experience: {job.experience}</p>
              <a
                href={mailtoLink}
                className="button"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="icon"
                >
                  <path
                    d="M15.75 13.802V8.25M15.75 8.25H10.198M15.75 8.25L8.25 15.75"
                    stroke="#FFFAEC"
                    strokeWidth="0.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 22.75C17.9371 22.75 22.75 17.9371 22.75 12C22.75 6.06294 17.9371 1.25 12 1.25C6.06294 1.25 1.25 6.06294 1.25 12C1.25 17.9371 6.06294 22.75 12 22.75Z"
                    stroke="#FFFAEC"
                    strokeWidth="0.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Apply Now
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Roles;
