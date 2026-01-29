import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// --- FIX: Preload the texture immediately ---
// This starts the 32MB download as soon as the app loads, 
// rather than waiting for the Scene to appear.
useTexture.preload("./image.png");

const Scene: React.FC = () => {
  const cyl = useRef<THREE.Mesh>(null);
  
  // The texture will likely be ready by the time this runs because of the preload
  const tex = useTexture("./image.png");
  
  // 1. Get viewport data
  const { viewport } = useThree();

  // 2. responsive logic: 
  // If viewport is small (mobile), scale based on width. 
  // If viewport is large (desktop), cap the size or scale differently.
  const cylinderWidth = viewport.width > 5 ? 1.5 : viewport.width / 2.5;

  useFrame((state, delta) => {
    if (cyl.current) {
      cyl.current.rotation.y += delta;
    }
  });

  return (
    // 3. Apply the dynamic scale here
    <group rotation={[0, 1.4, 0.5]} scale={cylinderWidth}>
      <mesh ref={cyl}>
        {/* args: [radiusTop, radiusBottom, height, segments...] */}
        <cylinderGeometry args={[1, 1, 1, 60, 60, true]} />
        <meshStandardMaterial 
            map={tex} 
            transparent 
            side={THREE.DoubleSide} 
            // Optional: Helps with transparency rendering on some GPUs
            depthWrite={false} 
        />
      </mesh>
    </group>
  );
};

export default Scene;