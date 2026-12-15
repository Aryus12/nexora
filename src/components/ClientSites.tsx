"use client";
import { useState, useMemo } from "react";
import { Search, Store, MapPin, Star, Package, ChevronDown, ChevronUp } from "lucide-react";
import { useApp } from "./Providers";

export default function ClientSites() {
  const { state } = useApp();
  const [query, setQuery] = useState("");
  const [expandedShops, setExpandedShops] = useState<Set<string>>(new Set());

  const shopsWithProducts = useMemo(() => {
    const shopMap = new Map<string, any[]>();
    
    state.products.forEach((p) => {
      const imported = state.importedProducts.find((ip) => ip.productId === p.id);
      if (imported && imported.visible) {
        if (!shopMap.has(p.shop)) {
          shopMap.set(p.shop, []);
        }
        shopMap.get(p.shop)!.push({
          ...p,
          sellerPrice: imported.sellerPrice,
          customTitle: imported.customTitle,
        });
      }
    });

    return Array.from(shopMap.entries()).map(([shopName, products]) => ({
      name: shopName,
      products,
      productCount: products.length,
    }));
  }, [state.products, state.importedProducts]);

  const filteredShops = useMemo(() => {
    if (!query) return shopsWithProducts;
    return shopsWithProducts.filter((shop) =>
      shop.name.toLowerCase().includes(query.toLowerCase()) ||
      shop.products.some((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [shopsWithProducts, query]);

  const toggleShop = (shopName: string) => {
    setExpandedShops((prev) => {
      const next = new Set(prev);
      if (next.has(shopName)) {
        next.delete(shopName);
      } else {
        next.add(shopName);
      }
      return next;
    });
  };

  const toggleFavorite = (productId: string) => {
    const isFavorite = state.favorites.includes(productId);
    const newFavorites = isFavorite
      ? state.favorites.filter((id) => id !== productId)
      : [...state.favorites, productId];
    // setState({ ...state, favorites: newFavorites });
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mon espace</span>
          <h1>Tous les produits des boutiques</h1>
          <p>Découvrez tous les produits proposés par nos vendeurs partenaires.</p>
        </div>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "20px",
          marginBottom: "24px",
          border: "1px solid #e7ebf1",
        }}
      >
        <div style={{ position: "relative", maxWidth: 400 }}>
          <Search size={18} style={{ position: "absolute", left: 12, top: 10, color: "#64748b" }} />
          <input
            className="input"
            style={{ paddingLeft: 40 }}
            placeholder="Rechercher une boutique ou un produit..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredShops.length === 0 ? (
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "60px 40px",
            textAlign: "center",
            border: "1px solid #e7ebf1",
          }}
        >
          <Store size={48} style={{ color: "#64748b", marginBottom: 16 }} />
          <h3 style={{ fontSize: "18px", marginBottom: 8 }}>Aucun produit trouvé</h3>
          <p className="muted">Aucun produit ne correspond à votre recherche.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {filteredShops.map((shop) => {
            const isExpanded = expandedShops.has(shop.name);
            return (
              <div
                key={shop.name}
                style={{
                  background: "white",
                  borderRadius: "12px",
                  border: "1px solid #e7ebf1",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => toggleShop(shop.name)}
                  style={{
                    width: "100%",
                    padding: "20px",
                    background: "none",
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    cursor: "pointer",
                    borderBottom: isExpanded ? "1px solid #e7ebf1" : "none",
                  }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      background: "#e5edfb",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#2457b8",
                      fontWeight: 700,
                      fontSize: 20,
                      flexShrink: 0,
                    }}
                  >
                    {shop.name.charAt(0)}
                  </div>
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: 4 }}>{shop.name}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: "13px", color: "#64748b" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <Package size={14} />
                        {shop.productCount} produits
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <Star size={14} fill="currentColor" />
                        4.5
                      </span>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp size={20} color="#64748b" /> : <ChevronDown size={20} color="#64748b" />}
                </button>

                {isExpanded && (
                  <div style={{ padding: "20px" }}>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                        gap: "16px",
                      }}
                    >
                      {shop.products.map((product) => {
                        const isFavorite = state.favorites.includes(product.id);
                        const isAvailable = product.stock > 0;
                        return (
                          <div
                            key={product.id}
                            style={{
                              background: "#f5f7fa",
                              borderRadius: 8,
                              overflow: "hidden",
                              border: "1px solid #e7ebf1",
                            }}
                          >
                            <div style={{ aspectRatio: 1, background: "#f5f7fa", position: "relative" }}>
                              {product.images?.[0] ? (
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                              ) : (
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 32,
                                  }}
                                >
                                  {product.emoji}
                                </div>
                              )}
                              <button
                                onClick={() => toggleFavorite(product.id)}
                                style={{
                                  position: "absolute",
                                  top: 8,
                                  right: 8,
                                  background: "white",
                                  border: "none",
                                  borderRadius: "50%",
                                  width: 28,
                                  height: 28,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  cursor: "pointer",
                                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                }}
                              >
                                <Star size={14} fill={isFavorite ? "#f59e0b" : "none"} color={isFavorite ? "#f59e0b" : "#64748b"} />
                              </button>
                              {!isAvailable && (
                                <div
                                  style={{
                                    position: "absolute",
                                    top: 8,
                                    left: 8,
                                    padding: "2px 6px",
                                    borderRadius: 8,
                                    fontSize: 10,
                                    fontWeight: 600,
                                    background: "#fee2e2",
                                    color: "#dc2626",
                                  }}
                                >
                                  Indisponible
                                </div>
                              )}
                            </div>
                            <div style={{ padding: 12 }}>
                              <div
                                style={{
                                  fontSize: 10,
                                  color: "#64748b",
                                  textTransform: "uppercase",
                                  fontWeight: 600,
                                  marginBottom: 4,
                                }}
                              >
                                {product.category}
                              </div>
                              <h4
                                style={{
                                  fontSize: 13,
                                  fontWeight: 600,
                                  color: "#101d35",
                                  marginBottom: 8,
                                  lineHeight: 1.3,
                                }}
                              >
                                {product.customTitle || product.name}
                              </h4>
                              <div
                                style={{
                                  fontSize: 16,
                                  fontWeight: 700,
                                  color: "#2563eb",
                                }}
                              >
                                {product.price.toLocaleString("fr-FR")} FCFA
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
