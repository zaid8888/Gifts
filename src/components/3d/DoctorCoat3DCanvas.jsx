import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useApp } from '../../context/AppContext';

// Canvas texture generator for the Doctor Name Badge "DR. ZAIMA ASIF"
function createBadgeTexture(name) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Background - Dark Obsidian / Slate Glass with Gold border
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 256);

  // Gold outer border
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 12;
  ctx.strokeRect(10, 10, 492, 236);

  // Inner border
  ctx.strokeStyle = '#f43f5e';
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 22, 468, 212);

  // Top Red Cross / Heart icon
  ctx.fillStyle = '#f43f5e';
  ctx.font = 'bold 36px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🩺  ❤️  🩺', 256, 70);

  // Name "DR. ZAIMA ASIF"
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px Playfair Display, serif';
  ctx.fillText(`DR. ${name.toUpperCase()}`, 256, 135);

  // Subtitle
  ctx.fillStyle = '#fbbf24';
  ctx.font = '500 24px sans-serif';
  ctx.fillText('SOULMATE & BELOVED WIFE', 256, 185);

  // Signature line
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'italic 18px serif';
  ctx.fillText('Crafted with Love by Rao Abdullah', 256, 218);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// 3D Doctor Coat Model Composition
function DoctorCoatMesh({ wifeName }) {
  const groupRef = useRef();

  // Create Badge Canvas Texture
  const badgeTexture = useMemo(() => createBadgeTexture(wifeName), [wifeName]);

  // Stethoscope Tube Path Curve
  const stethoscopeCurve = useMemo(() => {
    const points = [
      new THREE.Vector3(-0.55, 0.9, 0.25),
      new THREE.Vector3(-0.65, 0.4, 0.5),
      new THREE.Vector3(-0.4, -0.2, 0.6),
      new THREE.Vector3(0, -0.4, 0.65),
      new THREE.Vector3(0.4, -0.2, 0.6),
      new THREE.Vector3(0.65, 0.4, 0.5),
      new THREE.Vector3(0.55, 0.9, 0.25),
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle 3D float rotation & tilt animation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.35;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.4) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.4, 0]} scale={[1.15, 1.15, 1.15]}>
      
      {/* 1. Torso / Lab Coat Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.7, 0.85, 2.2, 32]} />
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.25}
          metalness={0.1}
          clearcoat={0.4}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* 2. Inner V-Neck Crimson Shirt */}
      <mesh position={[0, 0.65, 0.12]}>
        <cylinderGeometry args={[0.45, 0.35, 0.8, 32, 1, false, -Math.PI / 3, (2 * Math.PI) / 3]} />
        <meshStandardMaterial color="#e11d48" roughness={0.3} metalness={0.4} />
      </mesh>

      {/* 3. Left Lapel Collar */}
      <mesh position={[-0.32, 0.7, 0.42]} rotation={[0.2, 0.3, -0.25]}>
        <boxGeometry args={[0.28, 0.9, 0.08]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.2} />
      </mesh>

      {/* 4. Right Lapel Collar */}
      <mesh position={[0.32, 0.7, 0.42]} rotation={[0.2, -0.3, 0.25]}>
        <boxGeometry args={[0.28, 0.9, 0.08]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.2} />
      </mesh>

      {/* 5. Left Shoulder Sleeve */}
      <mesh position={[-0.9, 0.4, 0]} rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.28, 0.24, 1.3, 24]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>

      {/* 6. Right Shoulder Sleeve */}
      <mesh position={[0.9, 0.4, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.28, 0.24, 1.3, 24]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>

      {/* 7. Stethoscope Tubing Around Neck */}
      <mesh>
        <tubeGeometry args={[stethoscopeCurve, 64, 0.04, 12, false]} />
        <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Stethoscope Chest Piece / Resonator Bell */}
      <mesh position={[0, -0.4, 0.68]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.06, 32]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* 8. Doctor Name Badge "DR. ZAIMA ASIF" (Pinned to Left Chest) */}
      <group position={[-0.42, 0.25, 0.46]} rotation={[0, -0.2, 0.05]}>
        {/* Badge Base Plate */}
        <mesh>
          <boxGeometry args={[0.7, 0.38, 0.04]} />
          <meshStandardMaterial map={badgeTexture} roughness={0.2} metalness={0.3} />
        </mesh>
        {/* Badge Pin clip on top */}
        <mesh position={[0, 0.21, -0.01]}>
          <boxGeometry args={[0.25, 0.06, 0.03]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} />
        </mesh>
      </group>

      {/* 9. Golden Buttons Down Front */}
      {[0.2, -0.2, -0.6].map((yPos, i) => (
        <mesh key={i} position={[0, yPos, 0.45]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* 10. Pocket Pen Detail */}
      <mesh position={[0.42, 0.2, 0.44]} rotation={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.35, 16]} />
        <meshStandardMaterial color="#38bdf8" metalness={0.8} />
      </mesh>

    </group>
  );
}

// Surrounding Sparkles & Floating Red Hearts
function SurroundingSparks() {
  return (
    <>
      <Sparkles count={100} scale={7} size={3.5} speed={0.4} color="#fef08a" />
      <Sparkles count={60} scale={5} size={4} speed={0.6} color="#f43f5e" />
    </>
  );
}

export default function DoctorCoat3DCanvas() {
  const { wifeName } = useApp();

  return (
    <div className="w-full h-[480px] md:h-[580px] relative pointer-events-auto flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.1} />
        <pointLight position={[10, 10, 10]} intensity={1.8} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.0} color="#fda4af" />
        <pointLight position={[0, 0, 8]} intensity={1.2} color="#fbbf24" />
        <directionalLight position={[0, 8, 5]} intensity={1.5} />

        <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
          <DoctorCoatMesh wifeName={wifeName} />
        </Float>

        <SurroundingSparks />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.9}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.6}
        />
      </Canvas>

      {/* Floating 3D Badge Indicator */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-slate-900/90 backdrop-blur-md border border-amber-400/40 px-4 py-1.5 rounded-full text-xs text-amber-200 shadow-xl flex items-center gap-2 z-20">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
        <span>Interactive 3D Doctor Coat • 🩺 Badge: DR. {wifeName.toUpperCase()}</span>
      </div>
    </div>
  );
}
