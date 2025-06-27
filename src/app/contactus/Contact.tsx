"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import PhoneInput from "react-phone-input-2";
import ReCAPTCHA from "react-google-recaptcha";
import "react-phone-input-2/lib/style.css";
import "../../styles/contact.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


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

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LcUSFArAAAAANpaqHkQiwsbfUumL7XNC1etp0na";

export default function Contact() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabFromUrl = searchParams.get("tab") || "connect";

  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const [selectedTab, setSelectedTab] = useState(tabFromUrl);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [isBottom, setIsBottom] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [tabFromUrl]);


  const validate = () => {
    const newErrors: Errors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (!/^[a-zA-Z]+$/.test(formData.firstName)) {
      newErrors.firstName = "First name must contain only letters";
    }

    if (formData.lastName && !/^[a-zA-Z]+$/.test(formData.lastName)) {
      newErrors.lastName = "Last name must contain only letters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[1-9]\d{1,14}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid phone number";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    } else if (formData.subject.length > 100) {
      newErrors.subject = "Subject cannot exceed 100 characters";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.length > 500) {
      newErrors.message = "Message cannot exceed 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    if (!recaptchaRef.current) {
      alert("reCAPTCHA is not loaded.");
      return;
    }

    try {
      // Ensure reCAPTCHA is executed only if form validation is successful
      setIsSubmitting(true);
      const token = await recaptchaRef.current.executeAsync();
      console.log("reCAPTCHA Token:", token);

      // Submit the form data along with the token
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          captchaToken: token,
          type: selectedTab === "connect" ? "contact" : "enquiry",
        }),

      });

      const result = await response.json();
      if (response.ok) {
        toast.success("Form submitted successfully!", {
        position: "top-right",
        autoClose: 5000, // Toast will close after 5 seconds
      });
      } else {
        toast.error(`Error: ${result.message}`, {
        position: "top-right",
        autoClose: 5000,
      });
      }
    } catch (error) {
      console.error("Error executing reCAPTCHA:", error);
     toast.error("An error occurred during submission.", {
      position: "top-right",
      autoClose: 5000,
    });
    } finally {
      recaptchaRef.current.reset();
      setIsSubmitting(false);
    }
  };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();

  //   if (!validate()) return;

  //   if (!recaptchaRef.current) {
  //     alert("reCAPTCHA not ready");
  //     return;
  //   }

  //   const token = await recaptchaRef.current.executeAsync();
  //   recaptchaRef.current.reset();

  //   const response = await fetch("/api/send-email", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       ...formData,
  //       captchaToken: token,
  //       type: selectedTab === "connect" ? "contact" : "enquiry",
  //     }),
  //   });

  //   const result = await response.json();
  //   if (response.ok) {
  //     alert(result.message);
  //   } else {
  //     alert(`Error: ${result.message}`);
  //   }
  // };

  const handleTabChange = (tab: string) => {
    router.push(`/contactus?tab=${tab}`);
  };

  useEffect(() => {
    const checkIfBottom = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setIsBottom(scrollTop + clientHeight >= scrollHeight - 10);
    };

    window.addEventListener("scroll", checkIfBottom);
    return () => window.removeEventListener("scroll", checkIfBottom);
  }, []);

  const handleScrollToNext = () => {
    window.scrollTo({ top: isBottom ? 0 : window.innerHeight, behavior: "smooth" });
  };
  

  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-text">
          <h1 className="contact-heading">
            {selectedTab === "connect" ? (
              <>
                <span>
                  Let&apos;s Build <br />
                  Something <br />
                  Brilliant Together
                </span>
              </>
            ) : (
              <>
              Need assistance?
              </>
            )}
          </h1>
          <p className="contact-description">
            {selectedTab === "connect"
              ? "Reach out to explore a partnership, project, or product idea. We’re all ears — and code."
              : "We're happy to answer any questions you may have."}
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
                Let&apos;s Collaborate
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("enquiry")}
                className={`contact-tab ${selectedTab === "enquiry" ? "active" : ""}`}
              >
                General Enquiry
              </button>
            </div>

            <div className="contact-fields">
              <div className="field-group">
                <label>First Name*</label>
                <input
                  type="text"
                  placeholder="Enter first name"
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
                <label>{selectedTab === "connect" ? "What’s on your mind?*" : "Your Doubts*"}</label>
                <textarea
                  placeholder={selectedTab === "connect" ? "Describe your project" : "Write your question"}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                {errors.message && <p className="error">{errors.message}</p>}
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="submit-button"
                disabled={Object.keys(errors).length > 0}
              >
                {selectedTab === "connect" ? "Send your thought →" : "Submit →"}
              </button>
              <ToastContainer />
            </div>

            {/* reCAPTCHA hidden field */}
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={SITE_KEY}
              size="invisible"
              badge="bottomright"
            />
          </form>
          

        </div>
      </div>
    </section>
  );
}