"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Bounds } from "@react-three/drei";
import * as THREE from "three";

const quotes = [
  "Diamonds are a developer's best friend!",
  "Never dig straight down into production.",
  "I put the 'Nether' in Netherite.",
  "Creepers gonna creep.",
  "That's a nice portfolio you have there...",
  "Let's build something epic!",
  "Is it daytime yet?",
  "Enchanting my code with Efficiency V.",
];

function SteveModel({ currentSection }: { currentSection: string }) {
  const { scene } = useGLTF("/steve_3d/scene.gltf");
  const modelRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Determine target rotation (in radians) based on section
    switch (currentSection) {
      case "spawn":
        targetRotation.current = { x: -0.1, y: -0.5 }; // Front-Right
        break;
      case "stats":
        targetRotation.current = { x: -0.1, y: 0.5 }; // Front-Left
        break;
      case "crafting":
        targetRotation.current = { x: 0.1, y: -2.5 }; // Back-Right
        break;
      case "adventure":
        targetRotation.current = { x: 0.1, y: 2.5 }; // Back-Left
        break;
      case "enchant":
        targetRotation.current = { x: -0.4, y: -1.5 }; // Right Side looking down
        break;
      case "advancements":
        targetRotation.current = { x: 0.4, y: 1.5 }; // Left Side looking up
        break;
      case "portal":
        targetRotation.current = { x: 0, y: Math.PI }; // Directly Back
        break;
      default:
        targetRotation.current = { x: -0.1, y: 0 }; // Directly Front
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
      modelRef.current.rotation.x = THREE.MathUtils.damp(
        modelRef.current.rotation.x,
        targetRotation.current.x,
        4,
        delta
      );
      
      // Add a slight idle floating animation
      modelRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group ref={modelRef} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}

// Preload the model to prevent popping in
useGLTF.preload("/steve_3d/scene.gltf");

export function Steve3D({ currentSection }: { currentSection: string }) {
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, [currentSection]);

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 pointer-events-none hidden xl:block w-64 h-96">
      
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        <motion.div
          key={quote}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          className="absolute top-16 -left-40 bg-white text-black p-3 rounded-lg shadow-lg w-48 text-sm z-50"
          style={{ fontFamily: "var(--font-mono)", border: "2px solid #000" }}
        >
          <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-black" />
          <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-white" />
          {quote}
        </motion.div>
      </AnimatePresence>

      {/* 3D React Three Fiber Canvas */}
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <Environment preset="city" />
        <Bounds fit clip observe margin={1.2}>
          <SteveModel currentSection={currentSection} />
        </Bounds>
      </Canvas>

    </div>
  );
}
