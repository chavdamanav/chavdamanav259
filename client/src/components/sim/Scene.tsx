import { Canvas } from "@react-three/fiber";
import { Sky, Stars, Environment, Cloud } from "@react-three/drei";
import Aircraft from "./Aircraft";
import Terrain from "./Terrain";
import { Suspense } from "react";
import * as THREE from "three";
import skyTextureUrl from "@assets/generated_images/blue_sky_with_clouds_panorama.png";

export default function Scene() {
  return (
    <div className="w-full h-screen absolute top-0 left-0 -z-10 bg-black">
      <Canvas shadows>
        <Suspense fallback={null}>
          <fog attach="fog" args={['#87CEEB', 0, 1000]} />
          
          <ambientLight intensity={0.5} />
          <directionalLight 
            position={[100, 100, 50]} 
            intensity={1.5} 
            castShadow 
            shadow-mapSize={[2048, 2048]}
          />
          
          {/* Environment */}
          <Sky sunPosition={[100, 20, 100]} turbidity={0.5} rayleigh={0.5} />
          <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          {/* Clouds - using standard args */}
          <Cloud position={[-10, 100, -100]} opacity={0.5} speed={0.4} segments={20} />
          <Cloud position={[10, 80, -80]} opacity={0.5} speed={0.3} segments={20} />
          <Cloud position={[50, 120, 50]} opacity={0.5} speed={0.4} segments={20} />

          {/* Game Objects */}
          <Aircraft />
          <Terrain />
        </Suspense>
      </Canvas>
    </div>
  );
}
