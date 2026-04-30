"use client";

import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface MascotModelProps {
  points: number;
}

const MascotModel: React.FC<MascotModelProps> = ({ points }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  // Rotate slowly, speed up on hover
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (hovered ? 2 : 0.5);
      
      // Pulse scale slightly based on points (max scale 1.5)
      const targetScale = Math.min(1 + (points * 0.01), 1.5) * (hovered ? 1.1 : 1);
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  // Calculate color based on points (starts green, gets more golden/orange as points increase)
  const hue = Math.max(140 - points * 2, 40); // 140 is green, 40 is yellow/gold
  const color = new THREE.Color(`hsl(${hue}, 80%, 50%)`);

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        castShadow
        receiveShadow
      >
        <torusKnotGeometry args={[1, 0.3, 100, 16]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.1} 
          metalness={0.8}
          envMapIntensity={2}
        />
      </mesh>
    </Float>
  );
};

interface MascotProps {
  points?: number;
  className?: string;
}

export const Mascot: React.FC<MascotProps> = ({ points = 0, className = '' }) => {
  return (
    <div className={`w-full h-full relative ${className}`}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <Environment preset="city" />
        <MascotModel points={points} />
        <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2} far={4} />
      </Canvas>
    </div>
  );
};
