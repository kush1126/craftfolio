"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Bounds } from "@react-three/drei";
import * as THREE from "three";

const quotes = [
  "Dropping into the codebase...",
  "Winner Winner Chicken Dinner!",
  "Looting some dependencies.",
  "Keep your head down, bugs are everywhere.",
  "Reviving production server...",
  "Target acquired. Deploying.",
  "Need a Medkit? Try reloading.",
  "Zone is shrinking, push the code!",
];

function Model({ currentSection }: { currentSection: string }) {
  const { scene } = useGLTF("/pharaoh_3d/scene.gltf");
  const modelRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Determine target rotation (in radians) based on section
    switch (currentSection) {
      case "hero":
        targetRotation.current = { x: -0.1, y: -0.5 };
        break;
      case "loot":
        targetRotation.current = { x: 0, y: -1.0 };
        break;
      case "loadout":
        targetRotation.current = { x: -0.2, y: 0.5 };
        break;
      case "history":
        targetRotation.current = { x: 0, y: Math.PI }; // Back
        break;
      case "ranks":
        targetRotation.current = { x: 0.2, y: 1.5 };
        break;
      case "extract":
        targetRotation.current = { x: -0.1, y: 0 }; // Front
        break;
      default:
        targetRotation.current = { x: -0.1, y: -0.5 };
        break;
    }
  }, [currentSection]);

  useFrame((state, delta) => {
    if (modelRef.current) {
      // Smoothly interpolate current rotation to target rotation
      modelRef.current.rotation.y = THREE.MathUtils.damp(
        modelRef.current.rotation.y,
        targetRotation.current.y,
        4,
        delta
      );
      
      // Optional: keep X tilt based on section or just neutral
      modelRef.current.rotation.x = THREE.MathUtils.damp(
        modelRef.current.rotation.x,
        targetRotation.current.x,
        4,
        delta
      );
      
      // Idle float
      modelRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group ref={modelRef} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/pharaoh_3d/scene.gltf");

export function Pharaoh3D({ currentSection }: { currentSection: string }) {
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, [currentSection]);

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 pointer-events-none hidden xl:block w-64 h-96">
      
      {/* Speech Bubble / Comm Radio */}
      <AnimatePresence mode="wait">
        <motion.div
          key={quote}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          className="absolute top-16 -left-40 bg-black/80 text-[#D4A017] p-3 rounded-sm shadow-lg w-48 text-xs z-50"
          style={{ fontFamily: "var(--font-mono)", border: "1px solid #D4A017" }}
        >
          <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-t-6 border-b-6 border-l-8 border-transparent border-l-[#D4A017]" />
          <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-0 h-0 border-t-6 border-b-6 border-l-8 border-transparent border-l-black" />
          [COMM]: {quote}
        </motion.div>
      </AnimatePresence>

      {/* 3D Canvas */}
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <Environment preset="city" />
        <Bounds fit clip observe margin={1.2}>
          <Model currentSection={currentSection} />
        </Bounds>
      </Canvas>

    </div>
  );
}
