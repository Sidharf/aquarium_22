"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function OrangeFish() {
  const fishRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!fishRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Mostly stays bottom right, swims in random directions
    fishRef.current.position.x = 3 + Math.sin(time * 0.8) * 1;
    fishRef.current.position.y = -2 + Math.cos(time * 0.5) * 0.5;
    fishRef.current.position.z = 1 + Math.sin(time * 0.4) * 0.5;
    
    fishRef.current.rotation.y = Math.atan2(Math.cos(time * 0.8), 1);
  });

  return (
    <group ref={fishRef}>
      {/* Clownfish Body (Orange) */}
      <mesh scale={[1, 0.6, 0.3]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshPhysicalMaterial color="#FF8A65" roughness={0.1} metalness={0.2} />
      </mesh>
      
      {/* White Stripes */}
      <mesh position={[0.2, 0, 0]} scale={[0.2, 0.65, 0.35]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="white" />
      </mesh>
      <mesh position={[-0.2, 0, 0]} scale={[0.2, 0.65, 0.35]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="white" />
      </mesh>
      
      {/* Tail (Orange with black tip) */}
      <mesh position={[-0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.3, 0.1, 0.3]}>
        <coneGeometry args={[0.5, 1, 3]} />
        <meshBasicMaterial color="#FF8A65" />
      </mesh>
    </group>
  );
}
