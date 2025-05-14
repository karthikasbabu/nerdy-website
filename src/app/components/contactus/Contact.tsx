'use client';
import 'react-phone-input-2/lib/style.css';
import React, { useState } from 'react';
import PhoneInput from 'react-phone-input-2';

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
      // Submit logic here
      alert('Form submitted successfully!');
    }
  };

  return (
    <section className="min-h-screen bg-[linear-gradient(to_bottom,_#FFD400,_#FFF082)] px-6 py-16">
      <div className="mx-[160px] my-[111px] flex flex-col lg:flex-row gap-16">

        {/* Left Text Section */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-6 leading-tight transition-all duration-300">
            {selectedTab === 'connect' ? (
              <>
                Let’s Build <br /> Something <br /> Brilliant Together
              </>
            ) : (
              <>
                Do you <br /> have any <br /> Doubt?
              </>
            )}
          </h1>
          <p className="text-gray-800 text-base transition-all duration-300">
            {selectedTab === 'connect'
              ? 'Reach out to explore a partnership, project, or product idea. We’re all ears — and code.'
              : 'Ask anything do you want to know more we are always welcome to hear that.'}
          </p>
        </div>

        {/* Right Form Section */}
        <div className="flex-1">
          <form className="space-y-8" onSubmit={handleSubmit}>
            {/* Tabs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                type="button"
                onClick={() => handleTabChange('connect')}
                className={`text-xl font-semibold border-b-2 pb-2 transition-all duration-200 ${
                  selectedTab === 'connect' ? 'border-black' : 'border-transparent text-gray-600'
                }`}
              >
                Let’s Connect Here
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('enquiry')}
                className={`text-xl font-semibold border-b-2 pb-2 transition-all duration-200 ${
                  selectedTab === 'enquiry' ? 'border-black' : 'border-transparent text-gray-600'
                }`}
              >
                General Enquiry
              </button>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div>
                <label className="block text-sm font-medium mb-1">First Name*</label>
                <input
                  type="text"
                  placeholder="Enter first name"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full p-3 rounded border border-black-300"
                />
                {errors.firstName && <p className="text-sm text-red-600 mt-1">{errors.firstName}</p>}
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm font-medium mb-1">Last Name</label>
                <input
                  type="text"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full p-3 rounded border border-black-300"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-1">Email*</label>
                <input
                  type="email"
                  placeholder="Enter email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3 rounded border border-black-300"
                />
                {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium mb-1">Phone*</label>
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
                  buttonStyle={{
                    borderTopLeftRadius: '6px',
                    borderBottomLeftRadius: '6px',
                  }}
                  containerStyle={{ width: '100%' }}
                />
                {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone}</p>}
              </div>

              {/* Subject */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Subject*</label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full p-3 rounded border border-black-300"
                />
                {errors.subject && <p className="text-sm text-red-600 mt-1">{errors.subject}</p>}
              </div>

              {/* Textarea */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">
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
                  className="w-full p-3 rounded border border-black-300 min-h-[120px]"
                />
                {errors.message && <p className="text-sm text-red-600 mt-1">{errors.message}</p>}
              </div>
            </div>

            {/* Submit */}
            <div className="text-right">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition"
              >
                {selectedTab === 'connect' ? 'Send your thought →' : 'Submit →'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}