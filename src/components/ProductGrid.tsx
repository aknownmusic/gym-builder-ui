import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  loading,
}: {
  products: any[];
  loading: boolean;
}) {
  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "12px 20px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
        gap: "12px",
      }}
    >
      {loading && (
        <div style={{ color: "#aaa", gridColumn: "1 / -1" }}>Laden...</div>
      )}

      {!loading && products.length === 0 && (
        <div style={{ color: "#666", fontSize: "14px", gridColumn: "1 / -1" }}>
          Geen producten gevonden
        </div>
      )}

      {!loading &&
        products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
