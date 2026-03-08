"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, MeshTransmissionMaterial, Float, Sparkles, OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const GOLD = "#FFD422";
const AMBER = "#F2AE02";

function AbstractCore() {
  const coreRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.x = time * 0.2;
      coreRef.current.rotation.y = time * 0.3;
    }
    if (outerRef.current) {
      outerRef.current.rotation.x = -time * 0.1;
      outerRef.current.rotation.y = -time * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.y = time * 0.1;
      ringRef.current.rotation.x = Math.sin(time * 0.5) * 0.2;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        {/* Inner Glowing Core */}
        <mesh ref={coreRef} scale={1.2}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial 
            color={GOLD} 
            emissive={AMBER}
            emissiveIntensity={2}
            wireframe
            transparent
            opacity={0.8}
          />
        </mesh>

        {/* Outer Refractive Glass */}
        <mesh ref={outerRef} scale={1.8}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={2}
            chromaticAberration={0.05}
            anisotropy={0.1}
            distortion={0.1}
            distortionScale={0.3}
            temporalDistortion={0.1}
            iridescence={1}
            iridescenceIOR={1}
            iridescenceThicknessRange={[0, 1400]}
            color="#FFEA9F"
          />
        </mesh>

        {/* Orbiting Orbital Rings */}
        <group ref={ringRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={3.2}>
            <torusGeometry args={[1, 0.005, 16, 100]} />
            <meshBasicMaterial color={GOLD} transparent opacity={0.3} />
          </mesh>
          <mesh rotation={[Math.PI / 2, Math.PI / 6, 0]} scale={3.8}>
            <torusGeometry args={[1, 0.002, 16, 100]} />
            <meshBasicMaterial color={AMBER} transparent opacity={0.2} />
          </mesh>
        </group>

        {/* Floating Particles */}
        <Sparkles 
          count={60} 
          scale={7} 
          size={1.5} 
          speed={0.4} 
          opacity={0.6} 
          color={GOLD} 
        />
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color={GOLD} />
      
      {/* Adds beautiful HDR reflections to the glass material */}
      <Environment preset="city" />
      
      <AbstractCore />
      
      {/* Soft shadow beneath the shape */}
      <ContactShadows 
        position={[0, -3.5, 0]} 
        opacity={0.4} 
        scale={10} 
        blur={2} 
        far={4} 
        color="#F2AE02" 
      />
      
      <OrbitControls 
        enablePan={false} 
        enableZoom={false} 
        minPolarAngle={Math.PI / 2.5} 
        maxPolarAngle={Math.PI / 1.5} 
        autoRotate 
        autoRotateSpeed={0.5} 
      />
    </>
  );
}

export default function HeroVisual3D() {
  return (
    <div className="w-full h-full min-h-[400px] relative pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ width: "100%", height: "100%", outline: 'none' }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
