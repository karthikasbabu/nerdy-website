"use client";

import { X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./contactpopup.module.css";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactPopup({ isOpen, onClose }: Props) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  // Close popup with ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      {/* Popup */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="bg-[#0f0f0f] w-full max-w-2xl rounded-2xl p-10 relative border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-6 top-6 text-white/60 hover:text-white transition"
        >
          <X size={24} />
        </button>

        {/* Heading */}
        <h2 className="text-3xl font-semibold mb-8 text-white">
          Talk to our cloud experts
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Name fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <input
              name="firstName"
              placeholder="First Name"
              onChange={handleChange}
              className={styles.inputStyle}
            />

            <input
              name="lastName"
              placeholder="Last Name"
              onChange={handleChange}
              className={styles.inputStyle}
            />
          </div>

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className={styles.inputStyle}
          />

          <input
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            className={styles.inputStyle}
          />

          <input
            name="subject"
            placeholder="Subject"
            onChange={handleChange}
            className={styles.inputStyle}
          />

          <textarea
            name="message"
            placeholder="Your doubts"
            rows={5}
            onChange={handleChange}
            className={styles.inputStyle}
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-4 rounded-full text-lg font-semibold hover:scale-[1.02] transition-all duration-300"
          >
            Submit
          </button>

        </form>
      </motion.div>
    </div>
  );
}