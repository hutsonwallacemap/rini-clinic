import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, PresentationControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// An abstract premium 3D shape representing a pristine tooth/implant
function AbstractTooth() {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(t / 4) / 4;
    meshRef.current.rotation.z = Math.sin(t / 2) / 8;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]} scale={1.5}>
      <capsuleGeometry args={[1, 2, 32, 64]} />
      <meshStandardMaterial 
        color="#ffffff" 
        roughness={0.1}
        metalness={0.2}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

export default function Hero3D() {
  return (
    <Canvas 
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 2]} // Optimize performance by limiting pixel ratio
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#06b6d4" />
      
      <PresentationControls
        global
        rotation={[0, 0.3, 0]}
        polar={[-0.4, 0.2]}
        azimuth={[-1, 0.75]}
        config={{ mass: 2, tension: 400 }}
        snap={{ mass: 4, tension: 400 }}
      >
        <Float rotationIntensity={0.4} floatIntensity={2} speed={2}>
          <AbstractTooth />
        </Float>
      </PresentationControls>

      <ContactShadows 
        position={[0, -2.5, 0]} 
        opacity={0.4} 
        scale={10} 
        blur={2} 
        far={4} 
      />
      
      {/* City environment provides beautiful reflections without lagging out the scene */}
      <Environment preset="city" />
    </Canvas>
  );
}
