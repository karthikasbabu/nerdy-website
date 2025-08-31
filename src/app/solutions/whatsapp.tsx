"use client";
import React, { useEffect } from "react";
import whatsappIcon from "../../images/whatsapp.png";
import whatsappIconWhite from "../../images/image.png"; // Add a white version

const WhatsAppButton: React.FC = () => {
  useEffect(() => {
    const whatsappNumber = "917736774080"; // Replace with your WhatsApp number
    const defaultMessage = encodeURIComponent(
      "Hello! I would like to learn more about your services."
    );

    // Create the WhatsApp button
    const button = document.createElement("a");
    button.href = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
    button.style.position = "fixed";
    button.style.bottom = "140px"; // ✅ lifted higher to avoid overlap
    button.style.right = "1px";
    button.style.width = "90px";
    button.style.height = "90px";
    button.style.borderRadius = "50%";
    button.style.display = "flex";
    button.style.alignItems = "center";
    button.style.justifyContent = "center";
    button.style.zIndex = "1000";
    button.style.cursor = "pointer";
    button.style.transition = "transform 0.3s ease";

    const icon = document.createElement("img");
    icon.src = whatsappIcon.src;
    icon.alt = "WhatsApp";
    icon.style.width = "50%";
    icon.style.height = "50%";

    button.appendChild(icon);
    document.body.appendChild(button);

    // Function to update icon color based on visible section
    const updateIconColor = () => {
      const sections = document.querySelectorAll("[data-bg-color]");
      const buffer = 340;
      const midpoint = window.innerHeight / 2;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (
          rect.top <= midpoint + buffer &&
          rect.bottom >= midpoint - buffer
        ) {
          const bgColor = section.getAttribute("data-bg-color");
          if (bgColor === "dark") {
            icon.src = whatsappIconWhite.src; // ✅ use white version
          } else {
            icon.src = whatsappIcon.src; // ✅ default green/normal icon
          }
        }
      });
    };

    window.addEventListener("scroll", updateIconColor);
    window.addEventListener("resize", updateIconColor);

    // Initial update
    updateIconColor();

    return () => {
      button.remove();
      window.removeEventListener("scroll", updateIconColor);
      window.removeEventListener("resize", updateIconColor);
    };
  }, []);

  return null;
};

export default WhatsAppButton;
