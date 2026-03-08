"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Stars } from "@react-three/drei";
import { Suspense } from "react";
import WaterLine from "./features/WaterLine";
import TankFilter from "./features/TankFilter";
import BlueFish from "./features/BlueFish";
import OrangeFish from "./features/OrangeFish";
import Shipwreck from "./features/Shipwreck";
import Pebbles from "./features/Pebbles";
import Plant from "./features/Plant";
import { useAquarium } from "@/context/AquariumContext";

export default function AquariumScene() {
  const { scumLevel } = useAquarium();

  return (
    <div className="w-full h-screen bg-black overflow-hidden">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 2, 12]} fov={50} />
        <OrbitControls enablePan={false} maxDistance={20} minDistance={5} />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        
        <Suspense fallback={null}>
          <Environment preset="city" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          {/* Tank Glass Box */}
          <mesh receiveShadow position={[0, 0, 0]}>
            <boxGeometry args={[10, 6, 4]} />
            <meshPhysicalMaterial 
              transparent 
              opacity={0.3} 
              roughness={0} 
              metalness={0.1} 
              transmission={0.9} 
              thickness={0.5}
              color={scumLevel > 0 ? `rgb(${Math.floor(62 * (1 - scumLevel))}, ${Math.floor(198 * (1 - scumLevel/2))}, ${Math.floor(182 * (1 - scumLevel))})` : "#3EC6B6"}
            />
          </mesh>

          {/* Features */}
          <WaterLine />
          <TankFilter />
          <BlueFish />
          <OrangeFish />
          <Shipwreck />
          <Pebbles />
          <Plant />
        </Suspense>
      </Canvas>
    </div>
  );
}
