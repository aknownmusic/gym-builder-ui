"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useMemo } from "react";
import { useGymBuilder, type DroppedItem } from "@/store/gymBuilderStore";

export interface GymBuilderConfig {
  id: string;
  name: string;
  unit: string;
  shape: string;
  rotation: number;
  mirrorH: boolean;
  mirrorV: boolean;
  width: number;
  depth: number;
  height: number;
}

/* --- 3D Scene --- */
export default function Scene3D({ config }: { config: GymBuilderConfig }) {
  const { width, depth, height, rotation } = config;
  const { objects } = useGymBuilder(); // ✅ gedeelde store

  // --- Scaling ---
  const scaleFactor = 0.1;
  const w = width * scaleFactor;
  const d = depth * scaleFactor;
  const h = height * scaleFactor;
  const maxDim = Math.max(w, d);

  // --- Camera afstand ---
  const cameraDistance = maxDim * 1.4;

  // --- Memoized GridHelper ---
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(maxDim * 4, 50, "#aaa", "#ddd");
    g.position.y = 0.01;
    return g;
  }, [maxDim]);

  return (
    <Canvas
      shadows
      camera={{
        position: [cameraDistance, cameraDistance * 0.6, cameraDistance],
        fov: 45,
      }}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
      }}
    >
      {/* Lights */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[20, 30, 10]} intensity={1} castShadow />

      {/* Floor */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[w * 2, d * 2]} />
        <meshStandardMaterial color="#f0f0f0" />
      </mesh>

      {/* Room walls */}
      <group rotation={[0, THREE.MathUtils.degToRad(rotation), 0]}>
        {/* Front wall */}
        <mesh position={[0, h / 2, -d / 2]}>
          <boxGeometry args={[w, h, 0.1]} />
          <meshStandardMaterial color="#d0d0d0" />
        </mesh>

        {/* Back wall */}
        <mesh position={[0, h / 2, d / 2]}>
          <boxGeometry args={[w, h, 0.1]} />
          <meshStandardMaterial color="#d0d0d0" />
        </mesh>

        {/* Left wall */}
        <mesh position={[-w / 2, h / 2, 0]}>
          <boxGeometry args={[0.1, h, d]} />
          <meshStandardMaterial color="#d0d0d0" />
        </mesh>

        {/* Right wall */}
        <mesh position={[w / 2, h / 2, 0]}>
          <boxGeometry args={[0.1, h, d]} />
          <meshStandardMaterial color="#d0d0d0" />
        </mesh>
      </group>

      {/* Grid */}
      <primitive object={grid} />

      {/* ✅ Gym objects (gedeelde store) */}
      {objects.map((obj) => (
        <GymObject key={obj.id + obj.position.join(",")} obj={obj} />
      ))}

      {/* Controls */}
      <OrbitControls
        target={[0, h / 3, 0]}
        enablePan
        enableRotate
        enableZoom
        minDistance={2}
        maxDistance={maxDim * 4}
      />
    </Canvas>
  );
}

/* --- GymObject: zelfde vormen als in 2D --- */
function GymObject({ obj }: { obj: DroppedItem }) {
  const [x, z] = obj.position;
  const t = obj.type?.toLowerCase() || obj.title?.toLowerCase() || "";

  if (t.includes("bench")) {
    return (
      <group position={[x, 2, z]}>
        {/* seat */}
        <mesh position={[0, 1, 0]}>
          <boxGeometry args={[20, 2, 60]} />
          <meshStandardMaterial color="#2c2c2c" />
        </mesh>
        {/* frame */}
        <mesh position={[0, -2, 0]}>
          <boxGeometry args={[22, 2, 62]} />
          <meshStandardMaterial color="#444" />
        </mesh>
      </group>
    );
  }

  if (t.includes("rack") || t.includes("power")) {
    return (
      <group position={[x, 0, z]}>
        <mesh position={[0, 40, 0]}>
          <boxGeometry args={[50, 80, 50]} />
          <meshStandardMaterial color="#555" />
        </mesh>
      </group>
    );
  }

  if (t.includes("mat")) {
    return (
      <mesh position={[x, 0.1, z]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[100, 50]} />
        <meshStandardMaterial color="#777" />
      </mesh>
    );
  }

  if (t.includes("dumbbell") || t.includes("halter")) {
    return (
      <group position={[x, 4, z]}>
        <mesh>
          <cylinderGeometry args={[3, 3, 30, 16]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[0, 0, -15]}>
          <cylinderGeometry args={[8, 8, 4, 16]} />
          <meshStandardMaterial color="#111" />
        </mesh>
        <mesh position={[0, 0, 15]}>
          <cylinderGeometry args={[8, 8, 4, 16]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      </group>
    );
  }

  if (t.includes("bike")) {
    return (
      <group position={[x, 10, z]}>
        <mesh>
          <torusGeometry args={[20, 3, 16, 100]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[0, 20, 0]}>
          <boxGeometry args={[10, 40, 10]} />
          <meshStandardMaterial color="#333" />
        </mesh>
      </group>
    );
  }

  // fallback
  return (
    <mesh position={[x, 0.2, z]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[40, 40]} />
      <meshBasicMaterial color="#bbb" />
    </mesh>
  );
}
