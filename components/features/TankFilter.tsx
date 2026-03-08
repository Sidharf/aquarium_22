"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useAquarium } from "@/context/AquariumContext";
import * as THREE from "three";

export default function TankFilter() {
  const { isFilterOn, setIsFilterOn, setScumLevel } = useAquarium();
  const filterRef = useRef<THREE.Group>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!isFilterOn) {
      interval = setInterval(() => {
        setScumLevel((prev) => Math.min(prev + 0.1, 1));
      }, 1000); // 10 seconds to full scum
    } else {
      setScumLevel(0);
    }
    return () => clearInterval(interval);
  }, [isFilterOn, setScumLevel]);

  return (
    <group ref={filterRef} position={[-4, 2.5, 0]}>
      {/* Filter Body (Submerged) */}
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[0.8, 2, 0.8]} />
        <meshPhysicalMaterial color="#333333" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Filter Top (Switch) */}
      <mesh 
        position={[0, 0.5, 0]} 
        onClick={() => setIsFilterOn(!isFilterOn)}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = 'auto')}
      >
        <cylinderGeometry args={[0.5, 0.5, 0.4, 32]} />
        <meshPhysicalMaterial 
          color={isFilterOn ? "#4CD3A1" : "#FF8A65"} 
          emissive={isFilterOn ? "#4CD3A1" : "#FF8A65"}
          emissiveIntensity={0.5}
          metalness={0.9} 
          roughness={0.1} 
        />
      </mesh>
    </group>
  );
}
