import { useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Scene from "./3d/Scene";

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

export default function App({ config }: { config: GymBuilderConfig }) {
  useEffect(() => {
    console.log("📐 Config geladen:", config);
  }, [config]);

  return (
    <div className="flex h-screen">
      <Scene config={config} />
    </div>
  );
}
