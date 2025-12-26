"use client";

import { useState, useEffect } from "react";
import SidebarHeader from "./SidebarHeader";
import SidebarFilters from "./SidebarFilters";
import ProductGrid from "./ProductGrid";
import { useGymBuilder } from "@/store/gymBuilderStore";

export default function Sidebar({ projectName }: { projectName: string }) {
  const { objects } = useGymBuilder(); // 👈 echte objecten uit de scene
  const [saving, setSaving] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // 🔹 Producten laden
  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const res = await fetch("/api/gym-builder/products", { method: "GET" });
        const data = await res.json();
        setProducts(data.results || []);
      } catch (err) {
        console.error("❌ Fout bij laden producten:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  // 🔹 Project opslaan in Prisma via PUT /api/gym-builder/project/[id]
  const handleSave = async () => {
    setSaving(true);

    try {
      // project ID ophalen uit de URL
const segments = window.location.pathname.split("/");
const projectId = segments.pop(); // laatste deel = ID

      if (!projectId) throw new Error("Geen project-ID in URL gevonden.");

      // echte items uit Zustand-store
      const items = objects.map((obj) => ({
        id: obj.id,
        title: obj.title,
        type: obj.type,
        position: obj.position,
      }));

      const res = await fetch(`/api/gym-builder/project/${projectId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: projectName,
          unit: "meters",
          items,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Opslaan mislukt");
      }

      const data = await res.json();
      console.log("✅ Project opgeslagen:", data);
    } catch (err) {
      console.error("❌ Save error:", err);
      alert("Opslaan mislukt — check console voor details.");
    } finally {
      setSaving(false);
    }
  };

  // 🔹 Filteren van producten
  const filtered = products.filter((p) => {
    const matchCategory =
      activeCategory === "All" ||
      p.primaryCategory?.name
        ?.toLowerCase()
        .includes(activeCategory.toLowerCase());
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  // 🔹 UI
  return (
    <div
      style={{
        width: "340px",
        height: "100%",
        background: "#111",
        color: "white",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid #222",
      }}
    >
      <SidebarHeader projectName={projectName} />

      <SidebarFilters
        search={search}
        setSearch={setSearch}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <ProductGrid products={filtered} loading={loading} />

      <div style={{ padding: "16px 20px", borderTop: "1px solid #222" }}>
        <button
          onClick={handleSave}
          disabled={saving}
          style={{
            width: "100%",
            background: saving ? "#555" : "#0070f3",
            color: "white",
            padding: "10px",
            borderRadius: "6px",
            fontWeight: 600,
            cursor: "pointer",
            border: "none",
          }}
        >
          {saving ? "Saving..." : "Save project"}
        </button>
      </div>
    </div>
  );
}
