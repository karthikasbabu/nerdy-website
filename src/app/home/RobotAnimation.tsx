"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const RobotAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<SVGSVGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const leftArmRef = useRef<SVGGElement>(null);
  const rightArmRef = useRef<SVGGElement>(null);
  const leftEyeRef = useRef<SVGEllipseElement>(null);
  const rightEyeRef = useRef<SVGEllipseElement>(null);
  const antennaRef = useRef<SVGPathElement>(null);
  const gear1Ref = useRef<SVGGElement>(null);
  const gear2Ref = useRef<SVGGElement>(null);
  const gear3Ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

      // Continuous gear rotation
      gsap.to(gear1Ref.current, {
        rotation: 360,
        duration: 4,
        ease: "none",
        repeat: -1,
      });
      gsap.to(gear2Ref.current, {
        rotation: -360,
        duration: 3,
        ease: "none",
        repeat: -1,
      });
      gsap.to(gear3Ref.current, {
        rotation: 360,
        duration: 5,
        ease: "none",
        repeat: -1,
      });

      // Gentle robot bob
      gsap.to(robotRef.current, {
        y: -8,
        duration: 2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Arm wave sequence - left arm pivots from right (shoulder), right from left
      gsap.set(leftArmRef.current, { transformOrigin: "14px 0px" });
      gsap.set(rightArmRef.current, { transformOrigin: "0px 0px" });

      tl.to(leftArmRef.current, {
        rotation: -25,
        duration: 0.6,
        ease: "power2.inOut",
      }, 0)
        .to(rightArmRef.current, {
          rotation: 25,
          duration: 0.6,
          ease: "power2.inOut",
        }, 0)
        .to(leftArmRef.current, {
          rotation: 15,
          duration: 0.5,
          ease: "power2.inOut",
        }, 0.8)
        .to(rightArmRef.current, {
          rotation: -15,
          duration: 0.5,
          ease: "power2.inOut",
        }, 0.8)
        .to(leftArmRef.current, {
          rotation: 0,
          duration: 0.6,
          ease: "power2.inOut",
        }, 1.5)
        .to(rightArmRef.current, {
          rotation: 0,
          duration: 0.6,
          ease: "power2.inOut",
        }, 1.5);

      // Eye blink
      const eyeTl = gsap.timeline({ repeat: -1, repeatDelay: 3 });
      eyeTl
        .to([leftEyeRef.current, rightEyeRef.current], {
          attr: { ry: 2 },
          duration: 0.1,
        })
        .to([leftEyeRef.current, rightEyeRef.current], {
          attr: { ry: 6 },
          duration: 0.15,
          delay: 0.1,
        });

      // Antenna pulse
      gsap.to(antennaRef.current, {
        opacity: 0.4,
        duration: 1,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        repeatDelay: 1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="robot-animation">
      <svg
        ref={robotRef}
        viewBox="0 0 320 360"
        className="robot-animation__svg"
      >
        <defs>
          <linearGradient
            id="robotGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFD422" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#FFEBB8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F2AE02" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient
            id="robotDark"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#0D0D0D" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feFlood floodColor="#FFD422" floodOpacity="0.4" />
            <feComposite in2="blur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background gears */}
        <g ref={gear1Ref} transform="translate(50, 280)">
          <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(255,212,34,0.15)" strokeWidth="2" />
          <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(255,212,34,0.1)" strokeWidth="1" />
          {[...Array(8)].map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={22 * Math.cos((i * Math.PI) / 4)}
              y2={22 * Math.sin((i * Math.PI) / 4)}
              stroke="rgba(255,212,34,0.12)"
              strokeWidth="1"
            />
          ))}
        </g>
        <g ref={gear2Ref} transform="translate(270, 300)">
          <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(255,212,34,0.12)" strokeWidth="2" />
          {[...Array(6)].map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={18 * Math.cos((i * Math.PI) / 3)}
              y2={18 * Math.sin((i * Math.PI) / 3)}
              stroke="rgba(255,212,34,0.08)"
              strokeWidth="1"
            />
          ))}
        </g>
        <g ref={gear3Ref} transform="translate(160, 320)">
          <circle cx="0" cy="0" r="18" fill="none" stroke="rgba(255,235,184,0.1)" strokeWidth="1" />
          {[...Array(6)].map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={14 * Math.cos((i * Math.PI) / 3)}
              y2={14 * Math.sin((i * Math.PI) / 3)}
              stroke="rgba(255,235,184,0.06)"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* Robot body */}
        <g ref={headRef}>
          {/* Antenna */}
          <path
            ref={antennaRef}
            d="M160 70 L160 35 L165 25 L155 25 Z"
            fill="url(#robotGradient)"
            opacity="0.8"
          />
          <circle cx="160" cy="22" r="5" fill="#FFD422" filter="url(#glow)" />

          {/* Head */}
          <rect
            x="100"
            y="75"
            width="120"
            height="90"
            rx="12"
            fill="url(#robotDark)"
            stroke="url(#robotGradient)"
            strokeWidth="2"
          />
          <rect
            x="105"
            y="80"
            width="110"
            height="80"
            rx="8"
            fill="#0D0D0D"
            stroke="rgba(255,212,34,0.2)"
            strokeWidth="1"
          />

          {/* Eyes */}
          <ellipse
            ref={leftEyeRef}
            cx="135"
            cy="115"
            rx="12"
            ry="6"
            fill="#FFD422"
            filter="url(#softGlow)"
          />
          <ellipse
            ref={rightEyeRef}
            cx="185"
            cy="115"
            rx="12"
            ry="6"
            fill="#FFD422"
            filter="url(#softGlow)"
          />
          <ellipse cx="135" cy="114" rx="4" ry="2" fill="#1a1a1a" />
          <ellipse cx="185" cy="114" rx="4" ry="2" fill="#1a1a1a" />

          {/* Mouth / speaker grille */}
          <rect
            x="140"
            y="140"
            width="40"
            height="8"
            rx="2"
            fill="rgba(255,212,34,0.2)"
            stroke="rgba(255,212,34,0.3)"
            strokeWidth="1"
          />
          <line x1="147" y1="142" x2="147" y2="146" stroke="rgba(255,212,34,0.5)" strokeWidth="1" />
          <line x1="154" y1="140" x2="154" y2="148" stroke="rgba(255,212,34,0.5)" strokeWidth="1" />
          <line x1="161" y1="139" x2="161" y2="149" stroke="rgba(255,212,34,0.5)" strokeWidth="1" />
          <line x1="168" y1="140" x2="168" y2="148" stroke="rgba(255,212,34,0.5)" strokeWidth="1" />
          <line x1="175" y1="142" x2="175" y2="146" stroke="rgba(255,212,34,0.5)" strokeWidth="1" />
        </g>

        {/* Torso */}
        <rect
          x="115"
          y="170"
          width="90"
          height="100"
          rx="8"
          fill="url(#robotDark)"
          stroke="url(#robotGradient)"
          strokeWidth="2"
        />
        <rect
          x="155"
          y="190"
          width="10"
          height="60"
          rx="2"
          fill="rgba(255,212,34,0.15)"
        />
        <circle cx="160" cy="210" r="4" fill="rgba(255,212,34,0.4)" />
        <circle cx="160" cy="230" r="4" fill="rgba(255,212,34,0.3)" />
        <circle cx="160" cy="250" r="4" fill="rgba(255,212,34,0.2)" />

        {/* Left arm */}
        <g ref={leftArmRef} transform="translate(115, 185)">
          <rect
            x="0"
            y="0"
            width="14"
            height="55"
            rx="4"
            fill="url(#robotDark)"
            stroke="rgba(255,212,34,0.3)"
            strokeWidth="1"
          />
          <rect
            x="-5"
            y="50"
            width="24"
            height="12"
            rx="2"
            fill="url(#robotDark)"
            stroke="rgba(255,212,34,0.2)"
            strokeWidth="1"
          />
        </g>

        {/* Right arm */}
        <g ref={rightArmRef} transform="translate(191, 185)">
          <rect
            x="0"
            y="0"
            width="14"
            height="55"
            rx="4"
            fill="url(#robotDark)"
            stroke="rgba(255,212,34,0.3)"
            strokeWidth="1"
          />
          <rect
            x="-5"
            y="50"
            width="24"
            height="12"
            rx="2"
            fill="url(#robotDark)"
            stroke="rgba(255,212,34,0.2)"
            strokeWidth="1"
          />
        </g>

        {/* Base / legs */}
        <rect
          x="125"
          y="275"
          width="70"
          height="20"
          rx="4"
          fill="url(#robotDark)"
          stroke="rgba(255,212,34,0.25)"
          strokeWidth="1"
        />
        <rect
          x="135"
          y="292"
          width="20"
          height="15"
          rx="2"
          fill="url(#robotDark)"
          stroke="rgba(255,212,34,0.15)"
          strokeWidth="1"
        />
        <rect
          x="165"
          y="292"
          width="20"
          height="15"
          rx="2"
          fill="url(#robotDark)"
          stroke="rgba(255,212,34,0.15)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};

export default RobotAnimation;
