"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function Plant() {
  const plantRef = useRef<THREE.Group>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const { size, viewport } = useThree();

  useFrame((state) => {
    if (!plantRef.current) return;
    const time = state.clock.getElapsedTime();
    
    if (isDragging) {
      // Drag behavior
      plantRef.current.rotation.z = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, dragOffset));
    } else {
      // Natural swaying and elastic return
      const sway = Math.sin(time * 1.5) * 0.1;
      const elastic = plantRef.current.rotation.z * 0.9; // Simple return to center
      plantRef.current.rotation.z = sway + elastic;
    }
  });

  return (
    <group 
      ref={plantRef} 
      position={[4, -2.8, 1]}
      onPointerDown={(e) => {
        e.stopPropagation();
        setIsDragging(true);
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerMove={(e) => {
        if (isDragging) {
          const x = (e.clientX / size.width) * 2 - 1;
          setDragOffset(x * 2); // Map screen x to rotation
        }
      }}
      onPointerOver={() => (document.body.style.cursor = 'grab')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      {/* Plant Stock and Leaves */}
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} rotation={[0, (i * Math.PI * 2) / 5, 0]}>
          <mesh position={[0, 1, 0]} scale={[0.1, 2, 0.1]}>
            <cylinderGeometry args={[0.05, 0.1, 1, 8]} />
            <meshPhysicalMaterial color="#4CD3A1" roughness={0.5} metalness={0.1} />
          </mesh>
          <mesh position={[0, 1.5, 0.2]} rotation={[Math.PI / 4, 0, 0]} scale={[0.3, 0.8, 0.05]}>
            <sphereGeometry args={[0.5, 16, 16]} />
            <meshPhysicalMaterial color="#4CD3A1" roughness={0.5} metalness={0.1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
