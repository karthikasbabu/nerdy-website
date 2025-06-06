'use client';
import React, { useState, useEffect } from "react";
import "../../styles/roles.css";

const Roles = () => {
  const [key, setKey] = useState(null);

  useEffect(() => {
    // Set key only on the client-side
    setKey(window.location.pathname);
  }, []);

  const jobTitles = [
    "UI/UX Designer",
    "Frontend Developer",
    "Backend Developer",
    "Product Manager"
  ];

  return (
    <div id="roles" className="container" key={key}>
      <h1 className="heading">Open Positions</h1>
      <div className="grid">
        {jobTitles.map((title, index) => (
          <div key={index} className="card">
            <h2 className="title">{title}</h2>
            <p>Location: Remote</p>
            <p>Type: Full-Time</p>
            <p>Experience: 2+ years</p>
            <button className="button">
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
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Roles;
