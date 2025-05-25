'use client';
import 'react-phone-input-2/lib/style.css';
import React, { useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import '../../styles/contact.css';


import '../Navbar';


export default function Contact() {
  const [selectedTab, setSelectedTab] = useState('connect');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
const handleScrollToNext = () => {
  window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
};

  const handleTabChange = (tab: string) => {
    setSelectedTab(tab);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setErrors({});
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert('Form submitted successfully!');
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Left Text Section */}
        <div className="contact-text">
          <h1 className="contact-heading">
            {selectedTab === 'connect' ? (
              <>
                "Let’s Build <br /> Something <br /> Brilliant Together"
              </>
            ) : (
              <>
                Do you <br /> have any <br /> Doubt?
              </>
            )}
          </h1>
          <p className="contact-description">
  {selectedTab === 'connect'
    ? (
      <>
        Reach out to explore a partnership, project, or <br /> product idea. We’re all ears — and code.
      </>
    )
    : (
      <>
        Ask anything do you want to know more we <br /> are always welcome to hear that.
      </>
    )}
</p>

        </div>

        {/* Right Form Section */}
        <div className="contact-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            {/* Tabs */}
            <div className="contact-tabs">
              <button
                type="button"
                onClick={() => handleTabChange('connect')}
                className={`contact-tab ${selectedTab === 'connect' ? 'active' : ''}`}
              >
                Let’s Connect Here
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('enquiry')}
                className={`contact-tab ${selectedTab === 'enquiry' ? 'active' : ''}`}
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
                <label>Phone*</label>
                <PhoneInput
                  country={'in'}
                  value={formData.phone}
                  onChange={(value) => setFormData({ ...formData, phone: value })}
                  inputStyle={{
                    width: '100%',
                    height: '48px',
                    borderRadius: '6px',
                    border: '1px solid #d1d5db',
                    paddingLeft: '48px',
                  }}
                />
                {errors.phone && <p className="error">{errors.phone}</p>}
              </div>
              <div className="field-group full-width">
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
              <button type="submit" className="submit-button">
                {selectedTab === 'connect' ? 'Send your thought →' : 'Submit →'}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="fixed right-4 top-5/6 transform -translate-y-1/2 z-50">
  <button
    onClick={handleScrollToNext}
    aria-label="Scroll to next section"
    className="scroll-button bg-white text-black rounded-full p-3 shadow-lg hover:bg-black hover:text-white transition-colors duration-300 animate-bounce-smooth"
    style={{
      animationTimingFunction: "cubic-bezier(0.4, 0, 0.6, 1)",
      animationDuration: "1.5s",
      animationIterationCount: "infinite",
      animationDirection: "alternate",
    }}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      className="w-10 h-10"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14m-7-7l7 7 7-7" />
    </svg>
  </button>
</div>
    </section>
  );
}
