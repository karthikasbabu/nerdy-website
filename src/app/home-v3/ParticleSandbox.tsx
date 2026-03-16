"use client";
import React from "react";
import { ParticleTextEffect } from "@/components/ui/particle-text-effect";

const ParticleSandbox: React.FC = () => {
  return (
    <section className="relative bg-black">
      <ParticleTextEffect words={["NERDIENCE"]} />
    </section>
  );
};

export default ParticleSandbox;
