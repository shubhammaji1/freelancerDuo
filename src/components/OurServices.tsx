import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import Scene from './Scene'; 

const ServicesAnimation: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-[#030816] overflow-hidden flex items-center justify-center"> 
      
      {/* --- BACKGROUND TEXT LAYER --- */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0">
        <h1 className="text-[12vw] md:text-[15vw] font-black text-gray-800/30 dark:text-gray-700/10 leading-none select-none whitespace-nowrap">
          OUR SERVICES
        </h1>
        <p className="mt-4 text-gray-500/50 text-xl md:text-2xl font-light tracking-[0.5em] uppercase">
          Digital Excellence
        </p>
      </div>

      {/* --- FOREGROUND 3D LAYER --- */}
      <div className="absolute inset-0 z-10">
        {/* Added position to camera to standardise depth */}
        <Canvas flat camera={{ fov: 30, position: [0, 0, 7] }}>
          {/* <OrbitControls enableZoom={false} /> */}
          <ambientLight intensity={1} />
          
          <Scene />
          
          <EffectComposer>
            <Bloom
              mipmapBlur
              intensity={0.5} // Increased slightly for better visibility
              luminanceThreshold={0} 
              luminanceSmoothing={0} 
            />
          </EffectComposer>
        </Canvas>
      </div>
      
    </div>
  );
};

export default ServicesAnimation;