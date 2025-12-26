interface SidebarFiltersProps {
  search: string;
  setSearch: (v: string) => void;
  activeCategory: string;
  setActiveCategory: (v: string) => void;
}

export default function SidebarFilters({
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
}: SidebarFiltersProps) {
  return (
    <div style={{ padding: "12px 20px", borderBottom: "1px solid #222" }}>
      <input
        type="text"
        placeholder="Zoek producten..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "8px 10px",
          borderRadius: "6px",
          background: "#222",
          border: "1px solid #333",
          color: "white",
          marginBottom: "10px",
        }}
      />

      <select
        value={activeCategory}
        onChange={(e) => setActiveCategory(e.target.value)}
        style={{
          width: "100%",
          padding: "8px 10px",
          borderRadius: "6px",
          background: "#222",
          border: "1px solid #333",
          color: "white",
        }}
      >
        {["All", "Rack", "Bench", "Plate", "Barbell"].map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}
