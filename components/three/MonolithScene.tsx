"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

function ControlTower() {
  const groupRef = useRef<THREE.Group>(null);
  const targetRot = useRef({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const group = groupRef.current;
    if (reduced) {
      group.rotation.set(-0.04, 0.34, 0);
      return;
    }

    const { x, y } = state.pointer;
    targetRot.current.y += (x * 0.28 - targetRot.current.y) * 0.05;
    targetRot.current.x += (-y * 0.12 - targetRot.current.x) * 0.05;

    group.rotation.y += delta * 0.1 + (targetRot.current.y - group.rotation.y) * 0.04;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRot.current.x - 0.05, 0.05);
  });

  const shellMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#c7efff",
        metalness: 0.22,
        roughness: 0.16,
        transmission: 0.28,
        transparent: true,
        opacity: 0.82,
        thickness: 0.48,
        ior: 1.22,
        clearcoat: 0.9,
        clearcoatRoughness: 0.18,
        envMapIntensity: 0.42,
      }),
    []
  );

  const trimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#6c88d8",
        metalness: 0.52,
        roughness: 0.32,
      }),
    []
  );

  const beaconMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#b8ffe5",
        transparent: true,
        opacity: 0.72,
      }),
    []
  );

  const bandMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#d9f7ff",
        emissive: "#89cfe6",
        emissiveIntensity: 0.08,
        metalness: 0.15,
        roughness: 0.24,
      }),
    []
  );

  return (
    <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.22}>
      <group ref={groupRef} position={[0, -0.28, 0]}>
        <mesh position={[0, -1.18, 0]} material={shellMaterial}>
          <cylinderGeometry args={[0.44, 0.58, 3.15, 12]} />
        </mesh>

        <mesh position={[0, 0.78, 0]} material={shellMaterial}>
          <cylinderGeometry args={[0.78, 0.52, 0.76, 12]} />
        </mesh>

        <mesh position={[0, 0.72, 0]} material={bandMaterial}>
          <cylinderGeometry args={[0.74, 0.54, 0.12, 18]} />
        </mesh>

        <mesh position={[0, 0.92, 0]} material={bandMaterial}>
          <cylinderGeometry args={[0.7, 0.5, 0.08, 18]} />
        </mesh>

        <mesh position={[0, 1.18, 0]} material={trimMaterial}>
          <cylinderGeometry args={[0.66, 0.66, 0.06, 18]} />
        </mesh>

        <mesh position={[0, 1.42, 0]} material={trimMaterial}>
          <cylinderGeometry args={[0.07, 0.1, 0.52, 12]} />
        </mesh>

        <mesh position={[0, 1.76, 0]} material={beaconMaterial}>
          <sphereGeometry args={[0.08, 16, 16]} />
        </mesh>

        <mesh position={[0, -2.86, 0]} material={trimMaterial}>
          <cylinderGeometry args={[0.72, 0.82, 0.18, 14]} />
        </mesh>

        <mesh position={[0, -3.02, 0]} material={trimMaterial}>
          <cylinderGeometry args={[0.94, 0.84, 0.14, 14]} />
        </mesh>

        <mesh position={[0, -0.12, 0.38]} material={trimMaterial}>
          <boxGeometry args={[0.18, 2.18, 0.06]} />
        </mesh>

        <mesh position={[0, -0.12, -0.38]} material={trimMaterial}>
          <boxGeometry args={[0.18, 2.18, 0.06]} />
        </mesh>

        <mesh position={[0.34, -0.12, 0]} material={trimMaterial}>
          <boxGeometry args={[0.06, 2.18, 0.18]} />
        </mesh>

        <mesh position={[-0.34, -0.12, 0]} material={trimMaterial}>
          <boxGeometry args={[0.06, 2.18, 0.18]} />
        </mesh>
      </group>
    </Float>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.12} />
      <directionalLight position={[3.5, 4, 2]} intensity={0.48} color={"#8EE3FF"} />
      <directionalLight position={[-2.4, -1.8, 1]} intensity={0.14} color={"#4E7AFF"} />
      <pointLight position={[0, 1.6, 2.4]} intensity={0.32} color={"#dff7ff"} />
      <pointLight position={[0, 1.3, 0.6]} intensity={0.14} color={"#9ff6d5"} />
    </>
  );
}

export default function MonolithScene() {
  const reduced = usePrefersReducedMotion();
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.1, 6.4], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
    >
      <Suspense fallback={null}>
        <Lights />
        <ControlTower />
        <Environment preset="city" />
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom intensity={0.04} luminanceThreshold={0.7} luminanceSmoothing={0.82} mipmapBlur />
          <Vignette eskil={false} offset={0.24} darkness={0.78} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
