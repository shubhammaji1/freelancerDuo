import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const Scene: React.FC = () => {
  const cyl = useRef<THREE.Mesh>(null);
  const tex = useTexture("./image.png");
  
  // 1. Get viewport data
  const { viewport } = useThree();

  // 2. responsive logic: 
  // If viewport is small (mobile), scale based on width. 
  // If viewport is large (desktop), cap the size or scale differently.
  // 'viewport.width' is the width of the canvas in 3D units.
  
  // Adjust '3' to control how much space the cylinder takes up horizontally.
  // Higher number = smaller cylinder.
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
        {/* We keep base geometry at 1,1,1 and scale via the group above */}
        <cylinderGeometry args={[1, 1, 1, 60, 60, true]} />
        <meshStandardMaterial map={tex} transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

export default Scene;