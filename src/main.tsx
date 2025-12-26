import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./style.css";

// Config ophalen uit querystring
const params = new URLSearchParams(window.location.search);

const config = {
  id: params.get("id") || "temp",
  name: params.get("name") || "Naamloos project",
  unit: params.get("unit") || "meters",
  shape: params.get("shape") || "rect",
  rotation: Number(params.get("rotation")) || 0,
  mirrorH: params.get("mirrorH") === "true",
  mirrorV: params.get("mirrorV") === "true",
  width: Number(params.get("width")) || 600,
  depth: Number(params.get("depth")) || 400,
  height: Number(params.get("height")) || 300,
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App config={config} />
  </React.StrictMode>
);
