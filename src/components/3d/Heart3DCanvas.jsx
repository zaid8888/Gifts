import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useApp } from '../../context/AppContext';

// Parametric 3D Heart Mesh (Original Crimson & Gold Shading)
function HeartMesh({ currentMood }) {
  const meshRef = useRef();

  // Create Heart 2D Shape to Extrude into 3D
  const heartShape = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    shape.moveTo(x + 25, y + 25);
    shape.bezierCurveTo(x + 25, y + 25, x + 20, y, x, y);
    shape.bezierCurveTo(x - 30, y, x - 30, y + 35, x - 30, y + 35);
    shape.bezierCurveTo(x - 30, y + 55, x - 10, y + 77, x + 25, y + 95);
    shape.bezierCurveTo(x + 60, y + 77, x + 80, y + 55, x + 80, y + 35);
    shape.bezierCurveTo(x + 80, y + 35, x + 80, y, x + 50, y);
    shape.bezierCurveTo(x + 35, y, x + 25, y + 25, x + 25, y + 25);
    return shape;
  }, []);

  const extrudeSettings = useMemo(
    () => ({
      depth: 16,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 6,
      bevelThickness: 6,
    }),
    []
  );

  const moodColors = {
    romantic: '#ff0033',   // Pure Vibrant Crimson Red
    passionate: '#dc2626', // Intense Ruby Red
    serene: '#f43f5e',     // Bright Rose Red
    playful: '#ff2a55',    // Electric Coral Red
    magical: '#e11d48',    // Deep Passion Red
  };

  const currentColor = moodColors[currentMood] || moodColors.romantic;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.4;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.3) * 0.15;
      const scalePulse = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.05;
      meshRef.current.scale.set(scalePulse, scalePulse, scalePulse);
    }
  });

  return (
    <group position={[0, 0.4, 0]} scale={[0.025, -0.025, 0.025]}>
      <mesh ref={meshRef} position={[-25, -45, 0]}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshPhysicalMaterial
          color={currentColor}
          emissive={currentColor}
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.8}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
        />
      </mesh>
    </group>
  );
}

// Floating Background Petals/Hearts Particles
function FloatingParticles({ currentMood }) {
  const count = 120;
  const particlesRef = useRef();

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100;
      const factor = 20 + Math.random() * 80;
      const speed = 0.01 + Math.random() / 100;
      const xFactor = -10 + Math.random() * 20;
      const yFactor = -10 + Math.random() * 20;
      const zFactor = -10 + Math.random() * 20;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor });
    }
    return temp;
  }, [count]);

  useFrame(() => {
    if (!particlesRef.current) return;
    particles.forEach((particle, i) => {
      let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
      t = particle.t += speed;
      const s = Math.cos(t);

      dummy.position.set(
        (xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10),
        (yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10),
        (zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10)
      );
      dummy.scale.set(s * 0.15, s * 0.15, s * 0.15);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      particlesRef.current.setMatrixAt(i, dummy.matrix);
    });
    particlesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={particlesRef} args={[null, null, count]}>
      <dodecahedronGeometry args={[0.2, 0]} />
      <meshStandardMaterial color={currentMood === 'magical' ? '#d8b4fe' : '#fda4af'} roughness={0.3} metalness={0.8} />
    </instancedMesh>
  );
}

export default function Heart3DCanvas() {
  const { currentMood } = useApp();

  return (
    <div className="w-full h-[450px] md:h-[550px] relative pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#fda4af" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#f43f5e" />
        <directionalLight position={[0, 5, 5]} intensity={1.2} />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <HeartMesh currentMood={currentMood} />
        </Float>

        <FloatingParticles currentMood={currentMood} />
        <Sparkles count={80} scale={6} size={3} speed={0.4} color="#fef08a" />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 2.5}
        />
      </Canvas>

      {/* Floating 3D Badge indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-slate-900/80 backdrop-blur-md border border-rose-500/30 px-4 py-1.5 rounded-full text-xs text-rose-200 shadow-lg flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
        Interactive 3D Heart • Drag to rotate
      </div>
    </div>
  );
}
