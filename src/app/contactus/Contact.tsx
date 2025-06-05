"use client";
import { useRouter } from "next/navigation";
import "react-phone-input-2/lib/style.css";
import React, { useEffect, useState } from "react";
import PhoneInput from "react-phone-input-2";
import "../../styles/contact.css";
import { useSearchParams } from "next/navigation";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type Errors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
};

export default function Contact() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Instead of useState, derive selectedTab directly from URL param on each render
  const tabFromUrl = searchParams.get("tab") || "connect";

  // Use local state only for form data & errors
  const [selectedTab, setSelectedTab] = useState(tabFromUrl);
  const [isBottom, setIsBottom] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Errors>({});

  // Sync selectedTab state with URL param whenever it changes
  useEffect(() => {
    if (tabFromUrl !== selectedTab) {
      setSelectedTab(tabFromUrl);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setErrors({});
    }
  }, [tabFromUrl, selectedTab]);

    const handleTabChange = (tab: string) => {
    // No shallow routing here, just push to URL with tab param
    router.push(`/contactus?tab=${tab}`);
  };
  

 const validate = () => {
  const newErrors: Errors = {};

  // Validate first name
  if (!formData.firstName.trim()) {
    newErrors.firstName = 'First name is required';
  } else if (!/^[a-zA-Z]+$/.test(formData.firstName)) {
    newErrors.firstName = 'First name must contain only letters';
  }

  // Validate last name
  if (formData.lastName && !/^[a-zA-Z]+$/.test(formData.lastName)) {
    newErrors.lastName = 'Last name must contain only letters';
  }

  // Validate email
  if (!formData.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    newErrors.email = 'Enter a valid email address';
  }

  // Validate phone
  if (!formData.phone.trim()) {
    newErrors.phone = 'Phone number is required';
  } else if (!/^\+?[1-9]\d{1,14}$/.test(formData.phone)) {
    newErrors.phone = 'Enter a valid phone number';
  }

  // Validate subject
  if (!formData.subject.trim()) {
    newErrors.subject = 'Subject is required';
  } else if (formData.subject.length > 100) {
    newErrors.subject = 'Subject cannot exceed 100 characters';
  }

  // Validate message
  if (!formData.message.trim()) {
    newErrors.message = 'Message is required';
  } else if (formData.message.length > 500) {
    newErrors.message = 'Message cannot exceed 500 characters';
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact", // Specify the type
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (response.ok) {
        alert(result.message);
      } else {
        alert(`Error: ${result.message}`);
      }
    }
  };



  const handleScrollToNext = () => {
    if (isBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" }); // Scroll to next section
    }
  };

  useEffect(() => {
    const checkIfBottom = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setIsBottom(scrollTop + clientHeight >= scrollHeight - 10); // Adjust threshold as needed
    };

    window.addEventListener("scroll", checkIfBottom);
    return () => window.removeEventListener("scroll", checkIfBottom);
  }, []);

  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-text">
          <h1 className="contact-heading">
            {selectedTab === 'connect' ? (
              <>
                <span>
                  Let&apos;s Build <br />
                  Something <br />
                  Brilliant Together
                </span>
              </>
            ) : (
              <>
                Do you <br /> have any <br /> Doubt?
              </>
            )}
          </h1>
          <p className="contact-description">
            {selectedTab === 'connect'
              ? 'Reach out to explore a partnership, project, or product idea. We’re all ears — and code.'
              : 'Ask anything do you want to know more we are always welcome to hear that.'}
          </p>
        </div>

        <div className="contact-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-tabs">
        <button
          type="button"
          onClick={() => handleTabChange("connect")}
          className={`contact-tab ${selectedTab === "connect" ? "active" : ""}`}
        >
          Let’s Connect Here
        </button>
        <button
          type="button"
          onClick={() => handleTabChange("enquiry")}
          className={`contact-tab ${selectedTab === "enquiry" ? "active" : ""}`}
        >
          General Enquiry
        </button>
      </div>

            {/* Inputs */}
            <div className="contact-fields">
              <div className="field-group">
                <label>First Name*</label>
                <input
                  type="text"
                  placeholder="Enter first name"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
                {errors.firstName && <p className="error">{errors.firstName}</p>}
              </div>
              <div className="field-group">
                <label>Last Name</label>
                <input
                  type="text"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label>Email*</label>
                <input
                  type="email"
                  placeholder="Enter email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                {errors.email && <p className="error">{errors.email}</p>}
              </div>
              <div className="field-group">
  <label
    style={{
      display: "block",
      marginBottom: "10px",
      marginTop: "-1px",
      paddingBottom: "7px",
    }}
  >
    Phone*
  </label>
  <div className="phone-container">
    <PhoneInput
      country={"in"}
      value={formData.phone}
      onChange={(value) => setFormData({ ...formData, phone: value })}
      onBlur={() => {
        // Validate phone number on blur
        if (!/^\+?[1-9]\d{1,14}$/.test(formData.phone)) {
          alert("Please enter a valid phone number.");
        }
      }}
      inputStyle={{
        width: "100%",
        height: "49.2px",
        borderRadius: "6px",
        border: "1px solid #000",
        backgroundColor: "inherit",
        color: "#444",
        paddingLeft: "48px",
      }}
      buttonStyle={{
        borderRadius: "6px 0 0 6px",
        border: "0px solid #000",
        backgroundColor: "inherit",
      }}
      containerClass="custom-phone-input"
    />
  </div>
  {errors.phone && <p className="error">{errors.phone}</p>}
</div>


              <div className="field-group full-width subject-field">
  <label>Subject*</label>
  <input
    type="text"
    placeholder="Enter subject"
    value={formData.subject}
    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
  />
  {errors.subject && <p className="error">{errors.subject}</p>}
</div>

              <div className="field-group full-width">
                <label>
                  {selectedTab === 'connect' ? "What’s on your mind?*" : "Your Doubts*"}
                </label>
                <textarea
                  placeholder={
                    selectedTab === 'connect'
                      ? "Deliver about your project"
                      : "Write your questions or doubts here"
                  }
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                {errors.message && <p className="error">{errors.message}</p>}
              </div>
            </div>

            {/* Submit */}
            <div className="form-actions">
              <button 
  type="submit" 
  className="submit-button" 
  disabled={Object.keys(errors).length > 0}>
  {selectedTab === 'connect' ? 'Send your thought →' : 'Submit →'}
</button>

            </div>
          </form>
        </div>
      </div>

      {/* Scroll Button */}
      {/* <div className="fixed right-4 top-4/5 transform -translate-y-1/2 z-50 flex flex-col items-center">
        <span
  className="scroll-text text-white text-sm mb-2"
  style={{
    animation: "fadeSlide 2s ease-in-out infinite",
    writingMode: "vertical-lr", // Align text vertically from bottom to top
    transform: "rotate(180deg)", // Flip the orientation for the desired flow
    letterSpacing: "0",
    lineHeight: "1",
    userSelect: "none",
    cursor: "default",
  }}
>
  {isBottom ? "Top" : "Scroll"}
</span>

        <button
          onClick={handleScrollToNext}
          aria-label={isBottom ? "Scroll to top" : "Scroll to next section"}
          className="scroll-button text-black rounded-full p-3"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 16 25"
            stroke="white"
            className="w-6 h-16"
            strokeWidth={0.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transform: isBottom ? "rotate(180deg)" : "none",
              transition: "transform 0.3s ease",
            }}
          >
            <path d="M8 2v18m-3-4l3 4 3-4" />
          </svg>
        </button>

        <style jsx>
          {`
            @keyframes fadeSlide {
              0% {
                opacity: 0;
                transform: translateY(10px);
              }
              50% {
                opacity: 1;
                transform: translateY(0);
              }
              100% {
                opacity: 0;
                transform: translateY(-10px);
              }
            }
          `}
        </style>
      </div> */}
    </section>
  );
}
