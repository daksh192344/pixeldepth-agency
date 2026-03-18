import { Float, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";

interface MeshProps {
  position: [number, number, number];
  color: string;
  speed?: number;
  geometry: "icosahedron" | "torusKnot" | "octahedron";
}

function AnimatedShape({ position, color, speed = 1, geometry }: MeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.3 * speed;
    meshRef.current.rotation.y += delta * 0.5 * speed;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        {geometry === "icosahedron" && <icosahedronGeometry args={[1.2, 0]} />}
        {geometry === "torusKnot" && (
          <torusKnotGeometry args={[0.8, 0.25, 100, 16]} />
        )}
        {geometry === "octahedron" && <octahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          wireframe={false}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

interface HeroSceneProps {
  mouseX: number;
  mouseY: number;
}

export default function HeroScene({ mouseX, mouseY }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ background: "transparent" }}
      gl={{ alpha: true, antialias: true }}
    >
      {/* Lights */}
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={3} color="#3B82F6" />
      <pointLight position={[-5, -5, 5]} intensity={2} color="#8B5CF6" />
      <pointLight position={[0, 8, -5]} intensity={1.5} color="#60A5FA" />

      {/* Stars background */}
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Shapes */}
      <AnimatedShape
        geometry="icosahedron"
        position={[-3.5, 1.5, 0]}
        color="#3B82F6"
        speed={0.8}
      />
      <AnimatedShape
        geometry="torusKnot"
        position={[3.5, -0.5, -1]}
        color="#8B5CF6"
        speed={0.6}
      />
      <AnimatedShape
        geometry="octahedron"
        position={[0, -2, 1]}
        color="#60A5FA"
        speed={1.2}
      />

      {/* Mouse parallax group */}
      <group rotation={[mouseY * 0.1, mouseX * 0.1, 0]}>
        <AnimatedShape
          geometry="icosahedron"
          position={[2.5, 2.5, -2]}
          color="#A78BFA"
          speed={0.4}
        />
        <AnimatedShape
          geometry="octahedron"
          position={[-2.5, -2, -2]}
          color="#7C3AED"
          speed={0.7}
        />
      </group>
    </Canvas>
  );
}
