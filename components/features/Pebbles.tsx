"use client";

import { useRef, useMemo } from "react";
import * as THREE from "three";

export default function Pebbles() {
  const count = 1000;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const positions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < count; i++) {
      pos.push([
        (Math.random() - 0.5) * 10, // x
        -3 + Math.random() * 0.2,   // y
        (Math.random() - 0.5) * 4   // z
      ]);
    }
    return pos;
  }, [count]);

  useMemo(() => {
    if (meshRef.current) {
      positions.forEach((pos, i) => {
        dummy.position.set(pos[0], pos[1], pos[2]);
        dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        dummy.scale.setScalar(0.05 + Math.random() * 0.1);
        dummy.updateMatrix();
        meshRef.current?.setMatrixAt(i, dummy.matrix);
      });
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [dummy, positions]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow receiveShadow>
      <sphereGeometry args={[1, 8, 8]} />
      <meshPhysicalMaterial color="#D7CCC8" roughness={0.9} metalness={0.1} />
    </instancedMesh>
  );
}
