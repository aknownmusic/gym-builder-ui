"use client";

import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { OrthographicCamera } from "@react-three/drei";
import { useRef, useCallback } from "react";
import { useGymBuilder, type DroppedItem } from "@/store/gymBuilderStore";
import type { GymBuilderConfig } from "./Scene3D";

/* --- Main 2D Scene --- */
export default function Scene2D({ config }: { config: GymBuilderConfig }) {
  const { width, depth, rotation } = config;
  const { objects, addObject } = useGymBuilder(); // ✅ gedeelde store
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.OrthographicCamera>(null);

  const maxDim = Math.max(width, depth);
  const zoom = 200 / maxDim;

  // 🔹 Schermpositie → wereldpositie
  const screenToWorld = useCallback(
    (x: number, y: number, camera: THREE.Camera, domElement: HTMLElement) => {
      const rect = domElement.getBoundingClientRect();
      const ndcX = ((x - rect.left) / rect.width) * 2 - 1;
      const ndcY = -((y - rect.top) / rect.height) * 2 + 1;
      const vector = new THREE.Vector3(ndcX, ndcY, 0);
      vector.unproject(camera);
      return [vector.x, vector.z] as [number, number];
    },
    []
  );

  // 🖱️ Drop handler — voegt object toe aan gedeelde store
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const data = e.dataTransfer.getData("application/json");
      if (!data) return;

      const item = JSON.parse(data) as DroppedItem;
      const canvas = containerRef.current?.querySelector("canvas");
      if (!canvas || !cameraRef.current) return;

      const [x, z] = screenToWorld(
        e.clientX,
        e.clientY,
        cameraRef.current,
        canvas
      );

      addObject({
        id: item.id,
        title: item.title,
        type: item.type,
        position: [x, z],
      });
    },
    [screenToWorld, addObject]
  );

  return (
    <div
      ref={containerRef}
      style={{ position: "absolute", inset: 0 }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <Canvas orthographic camera={{ position: [0, 200, 0], zoom }}>
        <SceneContent
          width={width}
          depth={depth}
          rotation={rotation}
          objects={objects}
          cameraRef={cameraRef}
        />
      </Canvas>
    </div>
  );
}

/* --- Scene content binnen Canvas --- */
function SceneContent({
  width,
  depth,
  rotation,
  objects,
  cameraRef,
}: {
  width: number;
  depth: number;
  rotation: number;
  objects: DroppedItem[];
  cameraRef: React.MutableRefObject<THREE.OrthographicCamera | null>;
}) {
  return (
    <>
      <color attach="background" args={["#f9fafb"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[50, 100, 50]} intensity={0.8} />

      <OrthographicCamera
        ref={cameraRef}
        makeDefault
        position={[0, 200, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />

      {/* 🔸 vloer */}
      <group rotation={[0, THREE.MathUtils.degToRad(rotation), 0]}>
        <mesh rotation-x={-Math.PI / 2}>
          <planeGeometry args={[width, depth]} />
          <meshBasicMaterial color="#e5e5e5" />
        </mesh>

        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(width, 0.1, depth)]} />
          <lineBasicMaterial color="#000" />
        </lineSegments>
      </group>

      {/* 🏋️ Product-objecten */}
      {objects.map((obj) => (
        <GymObject key={obj.id + obj.position.join(",")} obj={obj} />
      ))}
    </>
  );
}

/* --- GymObject: slimme 3D-vorm op basis van type --- */
function GymObject({ obj }: { obj: DroppedItem }) {
  const [x, z] = obj.position;
  const t = obj.type?.toLowerCase() || obj.title?.toLowerCase() || "";

  if (t.includes("bench")) {
    return (
      <group position={[x, 0, z]}>
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[20, 4, 60]} />
          <meshStandardMaterial color="#2c2c2c" />
        </mesh>
        <mesh position={[0, 7, 0]}>
          <boxGeometry args={[20, 2, 60]} />
          <meshStandardMaterial color="#444" />
        </mesh>
      </group>
    );
  }

  if (t.includes("rack") || t.includes("power")) {
    return (
      <group position={[x, 0, z]}>
        <mesh>
          <boxGeometry args={[50, 80, 50]} />
          <meshStandardMaterial color="#555" />
        </mesh>
      </group>
    );
  }

  if (t.includes("mat")) {
    return (
      <mesh position={[x, 0.2, z]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[100, 50]} />
        <meshStandardMaterial color="#777" />
      </mesh>
    );
  }

  if (t.includes("dumbbell") || t.includes("halter")) {
    return (
      <group position={[x, 0, z]}>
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
      <group position={[x, 0, z]}>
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

  // 🔸 fallback
  return (
    <mesh position={[x, 0.2, z]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[40, 40]} />
      <meshBasicMaterial color="#bbb" />
    </mesh>
  );
}
