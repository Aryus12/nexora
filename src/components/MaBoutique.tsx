"use client";
import { useState, useMemo } from "react";
import { Search, ShoppingBag, Heart, User, Menu, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Product } from "@/lib/data";
import { ImportedProduct } from "@/lib/storage";
import ProductCard from "./ProductCard";
import ProductDetailModal from "./ProductDetailModal";

interface MaBoutiqueProps {
  products: Product[];
  importedProducts: ImportedProduct[];
  shop: any;
  onProductClick: (product: Product) => void;
}

export default function MaBoutique({
  products,
  importedProducts,
  shop,
  onProductClick,
}: MaBoutiqueProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    const visibleImported = importedProducts.filter((ip) => ip.visible);
    const visibleProductIds = visibleImported.map((ip) => ip.productId);
    let filtered = products.filter((p) => visibleProductIds.includes(p.id));

    if (query) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (categoryFilter !== "Toutes") {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    return filtered;
  }, [products, importedProducts, query, categoryFilter]);

  const categories = Array.from(
    new Set(
      importedProducts
        .filter((ip) => ip.visible)
        .map((ip) => {
          const product = products.find((p) => p.id === ip.productId);
          return product?.category;
        })
        .filter(Boolean)
    )
  );

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setDetailModalOpen(true);
    onProductClick(product);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f7fa" }}>
      <header
        style={{
          background: "white",
          borderBottom: "1px solid #e7ebf1",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {shop?.logo ? (
              <img
                src={shop.logo}
                alt={shop.name}
                style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }}
              />
            ) : (
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: shop?.theme?.primaryColor || "#2563eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "20px",
                  fontWeight: "700",
                }}
              >
                {shop?.name?.charAt(0) || "B"}
              </div>
            )}
            <div>
              <h1 style={{ fontSize: "20px", fontWeight: "700", margin: 0, color: "#101d35" }}>
                {shop?.name || "Ma Boutique"}
              </h1>
              <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
                {shop?.description?.slice(0, 60)}...
              </p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ position: "relative" }}>
              <Search size={18} style={{ color: "#64748b" }} />
              <input
                className="input"
                style={{
                  paddingLeft: 36,
                  width: 250,
                  fontSize: "14px",
                }}
                placeholder="Rechercher un produit..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "32px 24px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "250px 1fr",
            gap: "32px",
          }}
        >
          <aside>
            <div
              style={{
                background: "white",
                borderRadius: "12px",
                padding: "20px",
                marginBottom: "24px",
                border: "1px solid #e7ebf1",
              }}
            >
              <h3 style={{ fontSize: "14px", fontWeight: "600", marginBottom: "16px" }}>
                Catégories
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <button
                  onClick={() => setCategoryFilter("Toutes")}
                  style={{
                    padding: "8px 12px",
                    background: categoryFilter === "Toutes" ? "#f5f7fa" : "transparent",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: "13px",
                    fontWeight: categoryFilter === "Toutes" ? "600" : "400",
                    color: categoryFilter === "Toutes" ? "#101d35" : "#64748b",
                  }}
                >
                  Toutes les catégories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => cat && setCategoryFilter(cat)}
                    style={{
                      padding: "8px 12px",
                      background: categoryFilter === cat ? "#f5f7fa" : "transparent",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      textAlign: "left",
                      fontSize: "13px",
                      fontWeight: categoryFilter === cat ? "600" : "400",
                      color: categoryFilter === cat ? "#101d35" : "#64748b",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                background: "white",
                borderRadius: "12px",
                padding: "20px",
                border: "1px solid #e7ebf1",
              }}
            >
              <h3 style={{ fontSize: "14px", fontWeight: "600", marginBottom: "16px" }}>
                Contact
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {shop?.contactPhone && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "13px" }}>
                    <Phone size={16} style={{ color: "#64748b" }} />
                    <span>{shop.contactPhone}</span>
                  </div>
                )}
                {shop?.contactEmail && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "13px" }}>
                    <Mail size={16} style={{ color: "#64748b" }} />
                    <span>{shop.contactEmail}</span>
                  </div>
                )}
                {shop?.address && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "13px" }}>
                    <MapPin size={16} style={{ color: "#64748b" }} />
                    <span>{shop.address}</span>
                  </div>
                )}
              </div>
              {shop?.socialLinks && (
                <div
                  style={{
                    marginTop: 16,
                    paddingTop: 16,
                    borderTop: "1px solid #e7ebf1",
                    display: "flex",
                    gap: 12,
                  }}
                >
                  {shop.socialLinks.facebook && (
                    <a href={shop.socialLinks.facebook} target="_blank" rel="noopener noreferrer">
                      <Facebook size={18} style={{ color: "#64748b" }} />
                    </a>
                  )}
                  {shop.socialLinks.instagram && (
                    <a href={shop.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                      <Instagram size={18} style={{ color: "#64748b" }} />
                    </a>
                  )}
                  {shop.socialLinks.twitter && (
                    <a href={shop.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                      <Twitter size={18} style={{ color: "#64748b" }} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </aside>

          <main>
            {visibleProducts.length === 0 ? (
              <div
                style={{
                  background: "white",
                  borderRadius: "12px",
                  padding: "60px 40px",
                  textAlign: "center",
                  border: "1px solid #e7ebf1",
                }}
              >
                <ShoppingBag size={48} style={{ color: "#64748b", marginBottom: 16 }} />
                <h3 style={{ fontSize: "18px", marginBottom: 8 }}>Aucun produit disponible</h3>
                <p style={{ color: "#64748b", marginBottom: 24 }}>
                  Cette boutique n'a pas encore de produits visibles.
                </p>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: 24 }}>
                  <span className="muted" style={{ fontSize: "13px" }}>
                    {visibleProducts.length} produit(s)
                  </span>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                    gap: "20px",
                  }}
                >
                  {visibleProducts.map((product) => {
                    const imported = importedProducts.find((ip) => ip.productId === product.id);
                    return (
                      <div
                        key={product.id}
                        style={{
                          background: "white",
                          borderRadius: "12px",
                          overflow: "hidden",
                          border: "1px solid #e7ebf1",
                          transition: "transform 0.2s, box-shadow 0.2s",
                          cursor: "pointer",
                        }}
                        onClick={() => handleProductClick(product)}
                      >
                        <div
                          style={{
                            aspectRatio: "1",
                            background: "#f5f7fa",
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
                        </div>
                        <div style={{ padding: "16px" }}>
                          <div
                            style={{
                              fontSize: "11px",
                              color: "#64748b",
                              textTransform: "uppercase",
                              fontWeight: "600",
                              marginBottom: 8,
                            }}
                          >
                            {product.category}
                          </div>
                          <h3
                            style={{
                              fontSize: "14px",
                              fontWeight: "600",
                              color: "#101d35",
                              marginBottom: 8,
                              lineHeight: "1.4",
                            }}
                          >
                            {imported?.customTitle || product.name}
                          </h3>
                          <div
                            style={{
                              fontSize: "18px",
                              fontWeight: "700",
                              color: shop?.theme?.primaryColor || "#2563eb",
                            }}
                          >
                            {product.price.toLocaleString("fr-FR")} FCFA
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </main>
        </div>
      </div>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          isImported={true}
          isPublic={false}
        />
      )}
    </div>
  );
}
