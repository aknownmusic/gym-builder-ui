"use client";

import { useState } from "react";
import type { GymBuilderConfig } from "./Scene3D";
import Scene3D from "./Scene3D";
import Scene2D from "./Scene2D";
import Sidebar from "../components/Sidebar";


export default function Scene({ config }: { config: GymBuilderConfig }) {
  const [mode, setMode] = useState<"2d" | "3d">("3d");

  return (
    <div className="relative w-full h-screen flex-1">

      {/* ⭐ Sidebar bovenop */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 20,
          height: "100%",
          pointerEvents: "auto",
        }}
      >
        <Sidebar projectName={config.name} />
      </div>

      {/* ⭐ Toggle bovenop */}
      <div
        style={{
          position: "absolute",
          top: "15px",
          right: "20px",
          zIndex: 30,
        }}
      >
        <button
          onClick={() => setMode("2d")}
          style={{ padding: "8px 16px", background: mode === "2d" ? "#000" : "#fff", color: mode === "2d" ? "#fff" : "#000" }}
        >
          2D
        </button>
        <button
          onClick={() => setMode("3d")}
          style={{ padding: "8px 16px", background: mode === "3d" ? "#000" : "#fff", color: mode === "3d" ? "#fff" : "#000" }}
        >
          3D
        </button>
      </div>

      {/* ⭐ Scene achter sidebar */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
        {mode === "3d" ? <Scene3D config={config} /> : <Scene2D config={config} />}
      </div>
    </div>
  );
}
