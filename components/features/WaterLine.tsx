"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function WaterLine() {
  const count = 500;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        x: (Math.random() - 0.5) * 10,
        y: 2.5 + Math.random() * 0.5,
        z: (Math.random() - 0.5) * 4,
        speed: 0.01 + Math.random() * 0.02,
        offset: Math.random() * Math.PI * 2
      });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();

    particles.forEach((p, i) => {
      const y = p.y + Math.sin(time * p.speed * 50 + p.offset) * 0.1;
      dummy.position.set(p.x, y, p.z);
      dummy.scale.setScalar(0.02 + Math.sin(time + p.offset) * 0.01);
      dummy.updateMatrix();
      meshRef.current?.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* Water Surface Shimmer */}
      <mesh position={[0, 3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 4]} />
        <meshPhysicalMaterial 
          transparent 
          opacity={0.4} 
          color="#3EC6B6" 
          roughness={0} 
          metalness={0.5} 
          transmission={0.8}
          thickness={0.1}
          reflectivity={1}
        />
      </mesh>
      
      {/* Bubbles */}
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="white" transparent opacity={0.3} />
      </instancedMesh>
    </group>
  );
}
