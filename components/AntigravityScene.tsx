"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function StarfieldParticles({ count = 550 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const cyan = new THREE.Color("#00e5ff");
    const purple = new THREE.Color("#7c3aed");
    const white = new THREE.Color("#e2e8f0");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 4 + Math.random() * 17;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = (Math.random() - 0.5) * 20;
      pos[i3 + 2] = -2 - Math.random() * 15;

      const mixChoice = Math.random();
      const chosen = mixChoice < 0.45 ? cyan : mixChoice < 0.8 ? purple : white;
      col[i3] = chosen.r;
      col[i3 + 1] = chosen.g;
      col[i3 + 2] = chosen.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || document.hidden) return;
    pointsRef.current.rotation.y += delta * 0.024;
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      state.pointer.x * 0.5,
      0.03
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      state.pointer.y * 0.35,
      0.03
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function AntigravityCore() {
  const outerGroup = useRef<THREE.Group>(null);
  const coreMesh = useRef<THREE.Mesh>(null);
  const ringOne = useRef<THREE.Mesh>(null);
  const ringTwo = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (document.hidden) return;
    const t = state.clock.elapsedTime;
    if (coreMesh.current) {
      coreMesh.current.rotation.x += delta * 0.13;
      coreMesh.current.rotation.y += delta * 0.18;
      coreMesh.current.position.y = Math.sin(t * 0.8) * 0.2;
    }
    if (ringOne.current) {
      ringOne.current.rotation.z += delta * 0.16;
      ringOne.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.5) * 0.14;
    }
    if (ringTwo.current) {
      ringTwo.current.rotation.z -= delta * 0.11;
      ringTwo.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.4) * 0.18;
    }
    if (outerGroup.current) {
      outerGroup.current.rotation.y = THREE.MathUtils.lerp(
        outerGroup.current.rotation.y,
        state.pointer.x * 0.3,
        0.04
      );
      outerGroup.current.rotation.x = THREE.MathUtils.lerp(
        outerGroup.current.rotation.x,
        -state.pointer.y * 0.2,
        0.04
      );
    }
  });

  return (
    <group ref={outerGroup} position={[0, 0.2, -5.5]}>
      <mesh ref={coreMesh}>
        <icosahedronGeometry args={[2.15, 1]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.13} />
      </mesh>

      <mesh scale={0.72}>
        <octahedronGeometry args={[1.9, 0]} />
        <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.11} />
      </mesh>

      <mesh ref={ringOne}>
        <torusGeometry args={[3.4, 0.012, 12, 90]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.26} />
      </mesh>

      <mesh ref={ringTwo}>
        <torusGeometry args={[4.2, 0.01, 12, 90]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

export default function AntigravityScene() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none animate-[fadeIn_1.2s_ease-out_forwards]">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 1.25]}
        gl={{
          antialias: false,
          alpha: true,
          stencil: false,
          depth: false,
          powerPreference: "high-performance",
        }}
      >
        <StarfieldParticles count={550} />
        <AntigravityCore />
      </Canvas>
    </div>
  );
}
