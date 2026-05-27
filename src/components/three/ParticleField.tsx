"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const particleCount = Math.min(400, (navigator.hardwareConcurrency || 4) * 50);
  const pointsRef = useRef<THREE.Points>(null);
  const sparkRef = useRef<THREE.Points>(null);
  const sparkData = useRef<{ positions: Float32Array; velocities: Float32Array; lifetimes: Float32Array }>({
    positions: new Float32Array(12 * 3),
    velocities: new Float32Array(12 * 3),
    lifetimes: new Float32Array(12).fill(0),
  });

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;

      // Subtle blue-grey particles
      colors[i * 3] = 0.1 + Math.random() * 0.1;
      colors[i * 3 + 1] = 0.15 + Math.random() * 0.15;
      colors[i * 3 + 2] = 0.3 + Math.random() * 0.3;
    }
    return { positions, colors };
  }, [particleCount]);

  const sparkPositions = useMemo(() => new Float32Array(12 * 3), []);
  const sparkColors = useMemo(() => {
    const c = new Float32Array(12 * 3);
    for (let i = 0; i < 12; i++) {
      c[i * 3] = 1.0;
      c[i * 3 + 1] = 0.65 + Math.random() * 0.35;
      c[i * 3 + 2] = 0.0;
    }
    return c;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Drift particles
    if (pointsRef.current) {
      (pointsRef.current.material as THREE.PointsMaterial).opacity =
        0.3 + Math.sin(t * 0.5) * 0.05;
    }

    // Spark lifecycle
    const sd = sparkData.current;
    const SPARK_COUNT = 12;

    for (let i = 0; i < SPARK_COUNT; i++) {
      if (sd.lifetimes[i] > 0) {
        sd.lifetimes[i] -= 0.016;
        sd.positions[i * 3] += sd.velocities[i * 3] * 0.1;
        sd.positions[i * 3 + 1] += sd.velocities[i * 3 + 1] * 0.1;
        sd.positions[i * 3 + 2] += sd.velocities[i * 3 + 2] * 0.1;
        sd.velocities[i * 3 + 1] -= 0.003; // gravity
      } else if (Math.random() < 0.008) {
        // Spawn new spark
        sd.positions[i * 3] = (Math.random() - 0.5) * 12;
        sd.positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
        sd.positions[i * 3 + 2] = 0;
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 1.5;
        sd.velocities[i * 3] = Math.cos(angle) * speed;
        sd.velocities[i * 3 + 1] = Math.sin(angle) * speed + 0.5;
        sd.velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
        sd.lifetimes[i] = 0.3 + Math.random() * 0.5;
      } else {
        sd.positions[i * 3] = 999;
        sd.positions[i * 3 + 1] = 999;
        sd.positions[i * 3 + 2] = 999;
      }
    }

    sparkPositions.set(sd.positions);
    if (sparkRef.current) {
      (sparkRef.current.geometry as THREE.BufferGeometry).attributes.position.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Background dust particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={particleCount}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={colors}
            count={particleCount}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          vertexColors
          transparent
          opacity={0.3}
          sizeAttenuation
        />
      </points>

      {/* Welding sparks */}
      <points ref={sparkRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={sparkPositions}
            count={12}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={sparkColors}
            count={12}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function ParticleField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 75 }}
      style={{ background: "transparent" }}
      gl={{ alpha: true, antialias: false }}
    >
      <Particles />
    </Canvas>
  );
}
