import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import grassTextureUrl from "@assets/generated_images/seamless_grass_terrain_texture_top_down.png";

export default function Terrain() {
  const texture = useTexture(grassTextureUrl);
  
  // Configure texture repeating
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(100, 100);
  texture.anisotropy = 16;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[10000, 10000, 64, 64]} />
      <meshStandardMaterial 
        map={texture}
        color="#555" // Dim it slightly
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  );
}
