"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useEffect } from "react";
import { motion } from "framer-motion";
import '../../styles/globals.css';

// Helper function for email validation
const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const ProjectPlanCard: React.FC = () => {
  const [email, setEmail] = useState("");
  const [problemStatement, setProblemStatement] = useState("");
  const [budget, setBudget] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState(""); // State to show success message

  const handleEmailSubmit = () => {
    if (!email) {
      setError("Email is required.");
      return;
    } else if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setStep(2); // Move to the problem statement step
  };

  const handleProblemSubmit = () => {
    if (!problemStatement) {
      setError("Problem Statement is required.");
      return;
    }

    // Validate that the input starts with a letter or a digit
    const startsWithLetterOrDigit = /^[A-Za-z0-9]/.test(problemStatement);
    if (!startsWithLetterOrDigit) {
      setError("Problem Statement must start with a letter or a digit.");
      return;
    }

    setError("");
    setStep(3); // Move to the budget step
  };

  const handleBudgetSubmit = async () => {
  if (!budget) {
    setError("Budget is required.");
    return;
  }

  setError("");
  setSuccessMessage(""); // Clear any previous success messages

  try {
    console.log("Submitting data:", { email, problemStatement, budget }); // Debugging input
    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: "projectPlan",
        email,
        problemStatement,
        budget,
      }),
    });

    const data = await response.json();
    console.log("Response status:", response.status, "Response data:", data); // Debugging response

    if (response.ok) {
      setSuccessMessage("We have received your response. We will get back to you soon.");
    } else {
      setError(data.message || "Failed to send email. Please try again.");
    }
  } catch (err) {
    console.error("An error occurred:", err);
    setError("An error occurred. Please try again.");
  }
};



  return (
    <div
      className="flex flex-col items-center justify-center "
      style={{ backgroundColor: "#FFD400", padding: "20px" }}
    >
      {/* Conditionally render the headings only when there is no success message */}
      {!successMessage && (
        <>
          <h3
            style={{
              fontSize: "16px",
              color: "#000",
              fontWeight: "500",
              marginBottom: "10px",
            }}
          >
            Ready for a New Project?
          </h3>
          <h1
            style={{
              fontSize: "32px",
              color: "#000",
              fontWeight: "700",
              textAlign: "center",
              marginBottom: "30px",
            }}
          > 
            Let&apos;s Bring<br></br> Your Ideas to Life
          </h1>
        </>
      )}

      {/* Step 1: Email input */}
      {step === 1 && !successMessage && (
        <div className="flex flex-col items-center gap-2">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "12px 16px",
              fontSize: "16px",
              border: "none",
              borderBottom: "2px solid #000",
              outline: "none",
              width: "250px",
              textAlign: "center",
              backgroundColor: "transparent",
              marginBottom: "10px",
            }}
          />
          {error && (
            <span
              style={{
                color: "red",
                fontSize: "12px",
                marginBottom: "10px",
              }}
            >
              {error}
            </span>
          )}
          <button
            onClick={handleEmailSubmit}
            style={{
              padding: "10px 30px",
              backgroundColor: "white",
              color: "#000",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "500",
              border: "none",
              cursor: "pointer",
              transition: "background-color 0.3s",
            }}
          >
            Next
          </button>
        </div>
      )}

      {/* Step 2: Problem Statement input */}
      {step === 2 && !successMessage && (
        <div className="flex flex-col items-center gap-2">
          <textarea
            placeholder="Enter your problem statement"
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
            style={{
              padding: "12px 16px",
              fontSize: "16px",
              border: "none",
              borderBottom: "2px solid #000",
              outline: "none",
              width: "250px",
              textAlign: "center",
              backgroundColor: "transparent",
              marginBottom: "10px",
              height: "100px",
            }}
          />
          {error && (
            <span
              style={{
                color: "red",
                fontSize: "12px",
                marginBottom: "10px",
              }}
            >
              {error}
            </span>
          )}
          <button
            onClick={handleProblemSubmit}
            style={{
              padding: "10px 30px",
              backgroundColor: "white",
              color: "#000",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "500",
              border: "none",
              cursor: "pointer",
              transition: "background-color 0.3s",
            }}
          >
            Next
          </button>
        </div>
      )}

      {/* Step 3: Budget selection */}
      {step === 3 && !successMessage && (
        <div className="flex flex-col items-center gap-2">
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            style={{
              padding: "12px 16px",
              fontSize: "16px",
              border: "none",
              borderBottom: "2px solid #000",
              outline: "none",
              width: "250px",
              textAlign: "center",
              marginBottom: "10px",
              transition: "background-color 0.3s ease",
            }}
          >
            <option
              value=""
              style={{
                backgroundColor: "black", // Option background default
                color: "#FFD400", // Option text color default
              }}
            >
              Select your budget
            </option>
            <option
              value="under 5K USD"
              style={{
                backgroundColor: "black", // Option background default
                color: "#FFD400", // Option text color default
              }}
            >
              Under 5K USD
            </option>
            <option
              value="under 5-10K USD"
              style={{
                backgroundColor: "black", // Option background default
                color: "#FFD400", // Option text color default
              }}
            >
              Under 5-10K USD
            </option>
            <option
              value="under 10-25K USD"
              style={{
                backgroundColor: "black", // Option background default
                color: "#FFD400", // Option text color default
              }}
            >
              Under 10-25K USD
            </option>
            <option
              value="under 25-50K USD"
              style={{
                backgroundColor: "black", // Option background default
                color: "#FFD400", // Option text color default
              }}
            >
              Under 25-50K USD
            </option>
            <option
              value="above 50K USD"
              style={{
                backgroundColor: "black", // Option background default
                color: "#FFD400", // Option text color default
              }}
            >
              Above 50K USD
            </option>
          </select>

          {error && (
            <span
              style={{
                color: "red",
                fontSize: "12px",
                marginBottom: "10px",
              }}
            >
              {error}
            </span>
          )}
          <button
            onClick={handleBudgetSubmit}
            style={{
              padding: "10px 30px",
              backgroundColor: "white",
              color: "#000",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "500",
              border: "none",
              cursor: "pointer",
              transition: "background-color 0.3s",
            }}
          >
            Submit
          </button>
        </div>
      )}

      {/* Show success message only after budget is submitted */}
      {successMessage && (
        <div
          style={{
            marginTop: "20px",
            fontSize: "18px",
            fontWeight: "600",
            color: "#000",
            textAlign: "center",
          }}
        >
          {successMessage}
        </div>
      )}
    </div>
  );
};

const NavigationGrid: React.FC = () => {
  const router = useRouter();

  const cards = [
    { title: "About", bgColor: "#FFDB29", textColor: "#000", path: "/aboutus" },
    { title: "Solutions", bgColor: "#FFD400", textColor: "#000", path: "/solutions" },
    { title: "Case Studies", bgColor: "#FFDB29", textColor: "#000", path: "/CaseStudies" },
    { title: "Join", bgColor: "#FFD400", textColor: "#000", path: "/join" },
    { title: "Contact", bgColor: "#FFDB29", textColor: "#000", path: "/contactus" },
    {
      title: "Start with a New Project Plan",
      bgColor: "#FFD400",
      textColor: "#000",
      isStable: true,
      
    },
  ];

  const handleCardClick = (path: string | undefined) => {
    if (path) {
      router.push(path);
    }
  };

  return (
    <div className="grid grid-cols-3 grid-rows-2 h-screen font-poppins gap-4">
      {cards.map((card, index) => (
        <motion.div
  key={index}
  onClick={() => handleCardClick(card.path)}
  className={`flex items-center justify-center p-4 cursor-pointer ${
    card.isStable ? "" : "hover:shadow-lg"
  }`}
  initial={card.isStable ? {} : { opacity: 0, y: 20 }}
  animate={card.isStable ? {} : { opacity: 1, y: 0 }}
  whileHover={card.isStable ? {} : { scale: 1.05 }}
  transition={{ duration: 0.5, delay: index * 0.1 }}
  style={{
    backgroundColor: card.bgColor,
    color: card.textColor,
    boxShadow: card.isStable ? "none" : "0 4px 10px rgba(0,0,0,0.1)",
  }}
>

          {card.isStable ? (
            <ProjectPlanCard />
          ) : (
            <h3 className={`navigation-title ${card.title.toLowerCase().replace(/ /g, "-")}`}>
              {card.title}
            </h3>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default NavigationGrid;