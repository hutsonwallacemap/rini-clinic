import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PresentationControls, MeshTransmissionMaterial, Html, ContactShadows, Environment, Sphere, Sparkles } from '@react-three/drei';

function AbstractTooth() {
  return (
    <group>
      {/* Central Core - Dentin/Pulp */}
      <Sphere args={[1, 64, 64]} scale={[1, 1.2, 1]}>
        <meshPhysicalMaterial 
          color="#007AFF" 
          transmission={0.5} 
          opacity={1} 
          metalness={0.1} 
          roughness={0.1} 
          ior={1.5} 
          thickness={0.5} 
        />
        <Html distanceFactor={10} position={[1.2, 0, 0]}>
          <div className="glass-panel" style={{ padding: '8px 16px', fontSize: '14px', color: '#007AFF', fontWeight: '600', whiteSpace: 'nowrap', borderRadius: '12px' }}>
            <span style={{ fontSize: '10px', display: 'block', color: '#888', marginBottom: '2px', letterSpacing: '1px' }}>LAYER 02</span>
            DENTIN CORE
          </div>
        </Html>
      </Sphere>

      {/* Outer Shell - Enamel */}
      <Sphere args={[1.3, 64, 64]} scale={[1, 1.2, 1]}>
        <MeshTransmissionMaterial 
          backside 
          samples={4} 
          thickness={2} 
          chromaticAberration={0.05} 
          anisotropy={0.1} 
          distortion={0.1} 
          distortionScale={0.3} 
          temporalDistortion={0.1} 
          color="#ffffff" 
        />
        <Html distanceFactor={10} position={[-1.8, 1, 0]}>
          <div className="glass-panel" style={{ padding: '8px 16px', fontSize: '14px', color: '#111', fontWeight: '600', whiteSpace: 'nowrap', borderRadius: '12px' }}>
            <span style={{ fontSize: '10px', display: 'block', color: '#888', marginBottom: '2px', letterSpacing: '1px' }}>LAYER 01</span>
            ENAMEL SHIELD
          </div>
        </Html>
      </Sphere>
    </group>
  );
}

export default function ToothExplorer() {
  return (
    <div style={{ height: '500px', width: '100%', borderRadius: '32px', overflow: 'hidden', background: '#FAFAFC', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '24px', left: '24px', zIndex: 10 }}>
        <h4 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>3D Anatomy Explorer</h4>
        <p style={{ margin: 0, fontSize: '14px', color: '#888' }}>Drag to rotate. Interactive visual.</p>
      </div>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <Environment preset="city" />
        
        <PresentationControls 
          global 
          config={{ mass: 2, tension: 500 }} 
          snap={{ mass: 4, tension: 1500 }} 
          rotation={[0, 0.3, 0]} 
          polar={[-Math.PI / 3, Math.PI / 3]} 
          azimuth={[-Math.PI / 1.4, Math.PI / 2]}
        >
          <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <AbstractTooth />
            <Sparkles count={50} scale={4} size={2} speed={0.4} opacity={0.3} color="#007AFF" />
          </Float>
        </PresentationControls>
        
        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} />
      </Canvas>
    </div>
  );
}
