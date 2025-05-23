import React from "react";
import "../../styles/roles.css";


const Roles = () => {
  const jobTitles = [
    "UI/UX Designer",
    "Frontend Developer",
    "Backend Developer",
    "Product Manager"
  ];

  return (
    <div className="container">
      <h1 className="heading">Open Positions</h1>
      <div className="grid">
        {jobTitles.map((title, index) => (
          <div key={index} className="card">
            <h2 className="title">{title}</h2>
            <p>Location: Remote</p>
            <p>Type: Full-Time</p>
            <p>Experience: 2+ years</p>
            <button className="button">Apply Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Roles;
