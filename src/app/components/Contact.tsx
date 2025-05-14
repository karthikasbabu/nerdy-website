'use client';
import React from 'react';

export default function Contact() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-yellow-300 to-yellow-400 px-6 py-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        {/* Left Text Section */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-6 leading-tight">
            Let’s Build <br /> Something <br /> Brilliant Together
          </h1>
          <p className="text-gray-800 text-base">
            Reach out to explore a partnership, project, or product idea. We’re all ears — and code.
          </p>
        </div>
        {/* Right Form Section */}
        <div className="flex-1">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-1">First Name*</label>
                <input type="text" placeholder="Enter first name" required
                       className="w-full p-3 rounded border border-gray-300"/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Last Name</label>
                <input type="text" placeholder="Enter last name"
                       className="w-full p-3 rounded border border-gray-300"/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email*</label>
                <input type="email" placeholder="Enter mail" required
                       className="w-full p-3 rounded border border-gray-300"/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone*</label>
                <div className="flex items-center">
                  <span className="px-3 bg-gray-200 border border-r-0 border-gray-300 rounded-l text-sm">
                    🇮🇳 +91
                  </span>
                  <input type="tel" placeholder="Phone"
                         className="w-full p-3 border border-gray-300 rounded-r"/>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <input type="text" placeholder="Enter subject"
                     className="w-full p-3 rounded border border-gray-300"/>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">What’s on your mind?</label>
              <textarea placeholder="Deliver about your project"
                        className="w-full p-3 rounded border border-gray-300 min-h-[120px]"></textarea>
            </div>

            <div className="text-right">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">
                Send your thought →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
