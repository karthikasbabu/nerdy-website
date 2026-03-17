"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Float, Environment } from "@react-three/drei";
import * as THREE from "three";

// Metallic material for robot body
function MetalMaterial({ color = "#1a1a1a", emissive = "#000000" }: { color?: string; emissive?: string }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={0.85}
      roughness={0.25}
      emissive={emissive}
      envMapIntensity={1.2}
    />
  );
}

// Glowing eye material
function EyeMaterial() {
  return (
    <meshStandardMaterial
      color="#FFD422"
      emissive="#FFD422"
      emissiveIntensity={2}
      metalness={0.3}
      roughness={0.4}
    />
  );
}

const MOUSE_SENSITIVITY = 0.35;
const MOUSE_SMOOTHING = 0.08;

function RobotModel() {
  const group = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;

    // Head follows mouse - pointer is normalized -1 to 1
    targetRotation.current.y = pointer.x * MOUSE_SENSITIVITY;
    targetRotation.current.x = -pointer.y * MOUSE_SENSITIVITY;

    currentRotation.current.x = THREE.MathUtils.lerp(
      currentRotation.current.x,
      targetRotation.current.x,
      MOUSE_SMOOTHING
    );
    currentRotation.current.y = THREE.MathUtils.lerp(
      currentRotation.current.y,
      targetRotation.current.y,
      MOUSE_SMOOTHING
    );

    if (headRef.current) {
      headRef.current.rotation.x = currentRotation.current.x;
      headRef.current.rotation.y = currentRotation.current.y;
    }

    // Arms sway
    if (leftArm.current) {
      leftArm.current.rotation.z = Math.sin(t * 0.8) * 0.3 - 0.2;
    }
    if (rightArm.current) {
      rightArm.current.rotation.z = Math.sin(t * 0.8 + 1) * 0.3 + 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={0.4}>
      <group ref={group} position={[0, 0, 0]} scale={1.2}>
        {/* Head - follows mouse */}
        <group ref={headRef} position={[0, 1.5, 0]}>
          <RoundedBox args={[0.6, 0.5, 0.55]} radius={0.05} smoothness={4}>
            <MetalMaterial color="#252525" />
          </RoundedBox>
          {/* Antenna */}
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.2]} />
            <MetalMaterial color="#2a2a2a" />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <EyeMaterial />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.15, 0.08, 0.28]}>
            <sphereGeometry args={[0.08, 24, 24]} />
            <EyeMaterial />
          </mesh>
          <mesh position={[0.15, 0.08, 0.28]}>
            <sphereGeometry args={[0.08, 24, 24]} />
            <EyeMaterial />
          </mesh>
          {/* Eye pupils */}
          <mesh position={[-0.15, 0.08, 0.35]}>
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshStandardMaterial color="#0a0a0a" />
          </mesh>
          <mesh position={[0.15, 0.08, 0.35]}>
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshStandardMaterial color="#0a0a0a" />
          </mesh>
          {/* Mouth grille */}
          <mesh position={[0, -0.12, 0.28]}>
            <boxGeometry args={[0.25, 0.04, 0.02]} />
            <meshStandardMaterial color="#FFD422" emissive="#FFD422" emissiveIntensity={0.3} metalness={0.5} roughness={0.5} />
          </mesh>
        </group>

        {/* Neck */}
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.12, 0.15, 0.15, 16]} />
          <MetalMaterial color="#2a2a2a" />
        </mesh>

        {/* Torso */}
        <RoundedBox args={[0.5, 0.7, 0.35]} radius={0.04} smoothness={4} position={[0, 0.65, 0]}>
          <MetalMaterial color="#252525" />
        </RoundedBox>
        {/* Chest panel */}
        <mesh position={[0, 0.65, 0.2]}>
          <boxGeometry args={[0.15, 0.4, 0.02]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.75, 0.22]}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <EyeMaterial />
        </mesh>
        <mesh position={[0, 0.6, 0.22]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshStandardMaterial color="#FFD422" emissive="#FFD422" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0, 0.45, 0.22]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshStandardMaterial color="#FFD422" emissive="#FFD422" emissiveIntensity={0.5} />
        </mesh>

        {/* Left arm */}
        <group ref={leftArm} position={[-0.4, 0.9, 0]}>
          <mesh>
            <capsuleGeometry args={[0.06, 0.35, 8, 16]} />
            <MetalMaterial color="#2a2a2a" />
          </mesh>
          <group position={[0, -0.25, 0]}>
            <mesh>
              <boxGeometry args={[0.15, 0.08, 0.08]} />
              <MetalMaterial color="#252525" />
            </mesh>
          </group>
        </group>

        {/* Right arm */}
        <group ref={rightArm} position={[0.4, 0.9, 0]}>
          <mesh>
            <capsuleGeometry args={[0.06, 0.35, 8, 16]} />
            <MetalMaterial color="#2a2a2a" />
          </mesh>
          <group position={[0, -0.25, 0]}>
            <mesh>
              <boxGeometry args={[0.15, 0.08, 0.08]} />
              <MetalMaterial color="#252525" />
            </mesh>
          </group>
        </group>

        {/* Hips */}
        <group position={[0, 0.2, 0]}>
          <RoundedBox args={[0.45, 0.15, 0.3]} radius={0.03} smoothness={4}>
            <MetalMaterial color="#252525" />
          </RoundedBox>
        </group>

        {/* Legs */}
        <mesh position={[-0.12, -0.15, 0.05]}>
          <capsuleGeometry args={[0.06, 0.2, 8, 16]} />
          <MetalMaterial color="#2a2a2a" />
        </mesh>
        <mesh position={[0.12, -0.15, 0.05]}>
          <capsuleGeometry args={[0.06, 0.2, 8, 16]} />
          <MetalMaterial color="#2a2a2a" />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-3, 3, 2]} intensity={0.6} />
      <pointLight position={[0, 2, 2]} intensity={1.2} color="#FFD422" />
      <pointLight position={[2, 1, -1]} intensity={0.4} color="#FFEBB8" />
      <Environment preset="city" />
      <RobotModel />
    </>
  );
}

export default function Robot3D() {
  return (
    <div className="robot-3d-container">
      <Canvas
        camera={{ position: [0, 0.5, 4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
