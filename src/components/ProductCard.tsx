export default function ProductCard({ product }: { product: any }) {
  const offer = product.offers?.[0];

  // 🔹 Maak het element versleepbaar
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({
        id: product.id,
        title: product.title,
        type: product.primaryCategory?.name || "object",
        imageUrl: product.images?.[0]?.url, // ✅ voeg dit toe
      })
    );
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      style={{
        background: "#181818",
        border: "1px solid #333",
        borderRadius: "8px",
        padding: "8px",
        cursor: "grab",
        transition: "transform 0.1s ease",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "flex-start",
      }}
    >
      {product.images?.[0]?.url && (
        <img
          src={product.images[0].url}
          alt={product.title}
          style={{
            width: "100%",
            height: "100px",
            objectFit: "cover",
            borderRadius: "6px",
            marginBottom: "6px",
            pointerEvents: "none",
          }}
        />
      )}
      <div style={{ fontWeight: 600, fontSize: "13px" }}>
        {product.title.length > 40
          ? product.title.slice(0, 40) + "..."
          : product.title}
      </div>
      <div style={{ fontSize: "13px", color: "#ccc" }}>
        €{offer?.price?.toFixed(2) || "0,00"}
      </div>
      {offer && (
        <div style={{ fontSize: "12px", color: "#888" }}>
          {offer.stock > 0
            ? `Nog ${offer.stock} op voorraad`
            : "Niet op voorraad"}
        </div>
      )}
      {offer?.seller?.name && (
        <div style={{ fontSize: "12px", color: "#888" }}>
          {offer.seller.name}
        </div>
      )}
    </div>
  );
}
