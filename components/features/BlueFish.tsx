"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function BlueFish() {
  const fishRef = useRef<THREE.Group>(null);
  const [isClicked, setIsClicked] = useState(false);
  const [clickTime, setClickTime] = useState(0);

  useFrame((state) => {
    if (!fishRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
    if (isClicked) {
      if (time - clickTime > 3) {
        setIsClicked(false);
      } else {
        // Wriggle rapidly
        fishRef.current.rotation.y = Math.sin(time * 20) * 0.5;
        fishRef.current.position.y += Math.sin(time * 50) * 0.01;
      }
    } else {
      // Slow random movement
      fishRef.current.position.x = Math.sin(time * 0.5) * 2;
      fishRef.current.position.y = Math.cos(time * 0.3) * 1;
      fishRef.current.position.z = Math.sin(time * 0.2) * 1;
      fishRef.current.rotation.y = Math.atan2(Math.cos(time * 0.5), 1);
    }
  });

  return (
    <group 
      ref={fishRef} 
      onClick={(e) => {
        e.stopPropagation();
        setIsClicked(true);
        setClickTime(state => state); // This is just to trigger, will use clock time
      }}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      {/* Fish Body */}
      <mesh scale={[1.2, 0.8, 0.4]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshPhysicalMaterial color="#5DA9FF" roughness={0.1} metalness={0.2} />
      </mesh>
      
      {/* Yellow Fins */}
      <mesh position={[0, 0, 0.2]} rotation={[0, 0, Math.PI / 4]} scale={[0.3, 0.1, 0.05]}>
        <boxGeometry />
        <meshBasicMaterial color="#FFFF00" />
      </mesh>
      <mesh position={[0, 0, -0.2]} rotation={[0, 0, -Math.PI / 4]} scale={[0.3, 0.1, 0.05]}>
        <boxGeometry />
        <meshBasicMaterial color="#FFFF00" />
      </mesh>
      
      {/* Yellow Tail */}
      <mesh position={[-0.6, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.4, 0.1, 0.4]}>
        <coneGeometry args={[0.5, 1, 3]} />
        <meshBasicMaterial color="#FFFF00" />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[0.4, 0.1, 0.15]} scale={isClicked ? [0.1, 0.1, 0.1] : [0.05, 0.05, 0.05]}>
        <sphereGeometry />
        <meshBasicMaterial color="white" />
      </mesh>
      <mesh position={[0.4, 0.1, -0.15]} scale={isClicked ? [0.1, 0.1, 0.1] : [0.05, 0.05, 0.05]}>
        <sphereGeometry />
        <meshBasicMaterial color="white" />
      </mesh>
    </group>
  );
}
