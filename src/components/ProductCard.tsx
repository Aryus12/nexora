"use client";
import { Product } from "@/lib/data";
import { Star, ShoppingCart, Eye } from "lucide-react";

interface ProductCardProps {
  product: Product;
  showSupplierPrice?: boolean;
  onView?: (product: Product) => void;
  onImport?: (product: Product) => void;
  isImported?: boolean;
}

export default function ProductCard({
  product,
  showSupplierPrice = false,
  onView,
  onImport,
  isImported = false,
}: ProductCardProps) {
  const displayPrice = showSupplierPrice ? product.cost : product.price;
  const priceLabel = showSupplierPrice ? "Prix fournisseur" : "Prix";

  return (
    <div className="product-card" style={{ position: "relative" }}>
      <div
        className="product-image"
        style={{
          aspectRatio: "1",
          background: "#f5f7fa",
          borderRadius: "8px",
          overflow: "hidden",
          marginBottom: "12px",
          position: "relative",
        }}
      >
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "48px",
            }}
          >
            {product.emoji}
          </div>
        )}
        {product.rating && (
          <div
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              background: "rgba(255, 255, 255, 0.95)",
              padding: "4px 8px",
              borderRadius: "4px",
              fontSize: "11px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <Star size={12} fill="#f59e0b" color="#f59e0b" />
            {product.rating}
          </div>
        )}
      </div>
      <div style={{ marginBottom: "6px" }}>
        <span
          style={{
            fontSize: "11px",
            color: "#64748b",
            textTransform: "uppercase",
            fontWeight: "600",
            letterSpacing: "0.5px",
          }}
        >
          {product.category}
        </span>
      </div>
      <h3
        style={{
          fontSize: "14px",
          fontWeight: "600",
          color: "#101d35",
          marginBottom: "8px",
          lineHeight: "1.4",
        }}
      >
        {product.name}
      </h3>
      {showSupplierPrice && (
        <div
          style={{
            fontSize: "11px",
            color: "#64748b",
            marginBottom: "8px",
          }}
        >
          {product.supplier}
        </div>
      )}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "11px",
              color: "#64748b",
              marginBottom: "2px",
            }}
          >
            {priceLabel}
          </div>
          <div
            style={{
              fontSize: "16px",
              fontWeight: "700",
              color: "#101d35",
            }}
          >
            {displayPrice.toLocaleString("fr-FR")} FCFA
          </div>
        </div>
        {product.stock !== undefined && (
          <div
            style={{
              fontSize: "11px",
              color: product.stock > 10 ? "#16a34a" : "#f59e0b",
              fontWeight: "500",
            }}
          >
            {product.stock > 10 ? "En stock" : `Stock: ${product.stock}`}
          </div>
        )}
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        {onView && (
          <button
            className="btn btn-outline btn-sm"
            style={{ flex: 1 }}
            onClick={() => onView(product)}
          >
            <Eye size={13} />
            Voir
          </button>
        )}
        {onImport && !isImported && (
          <button
            className="btn btn-primary btn-sm"
            style={{ flex: 1 }}
            onClick={() => onImport(product)}
          >
            <ShoppingCart size={13} />
            Importer
          </button>
        )}
        {isImported && (
          <button
            className="btn btn-outline btn-sm"
            style={{ flex: 1, cursor: "default" }}
            disabled
          >
            Importé
          </button>
        )}
      </div>
    </div>
  );
}
