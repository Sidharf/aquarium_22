"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export default function Shipwreck() {
  const shipRef = useRef<THREE.Group>(null);

  return (
    <group ref={shipRef} position={[-3.5, -2, 0]} rotation={[0, Math.PI / 4, 0.2]}>
      {/* Broken Ship Hull - Main Section */}
      <mesh position={[0, 0, 0]} scale={[2, 0.8, 0.8]}>
        <sphereGeometry args={[1, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color="#5D4037" roughness={0.8} metalness={0.2} />
      </mesh>
      
      {/* Broken Ship Hull - Smaller Section */}
      <mesh position={[2, 0, 0.5]} rotation={[0.2, 0.3, 0.5]} scale={[1.2, 0.6, 0.6]}>
        <sphereGeometry args={[1, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color="#5D4037" roughness={0.8} metalness={0.2} />
      </mesh>
      
      {/* Ship Deck/Inside */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[2, 0.8, 0.1]}>
        <planeGeometry />
        <meshPhysicalMaterial color="#3E2723" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Title 'seabench' */}
      <Text
        position={[0, 0.4, 0.85]}
        fontSize={0.2}
        color="black"
        anchorX="center"
        anchorY="middle"
        rotation={[0, 0, 0]}
      >
        seabench
      </Text>
    </group>
  );
}
