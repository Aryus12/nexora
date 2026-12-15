"use client";
import { useState, useMemo } from "react";
import { Search, Filter, Heart, ShoppingBag, Store } from "lucide-react";
import { Product } from "@/lib/data";
import { useApp } from "./Providers";

export default function TousLesProduits() {
  const { state } = useApp();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");
  const [priceFilter, setPriceFilter] = useState("Tous");
  const [sortBy, setSortBy] = useState("nouveaute");

  const visibleProducts = useMemo(() => {
    const visibleImported = state.importedProducts.filter((ip) => ip.visible);
    const visibleProductIds = visibleImported.map((ip) => ip.productId);
    let filtered = state.products.filter((p) => visibleProductIds.includes(p.id));

    if (query) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (categoryFilter !== "Toutes") {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    if (priceFilter === "0-10000") {
      filtered = filtered.filter((p) => p.price <= 10000);
    } else if (priceFilter === "10000-50000") {
      filtered = filtered.filter((p) => p.price > 10000 && p.price <= 50000);
    } else if (priceFilter === "50000+") {
      filtered = filtered.filter((p) => p.price > 50000);
    }

    if (sortBy === "prix_asc") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === "prix_desc") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [state.products, state.importedProducts, query, categoryFilter, priceFilter, sortBy]);

  const categories = Array.from(new Set(state.products.map((p) => p.category)));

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
          <h1>Tous les produits</h1>
          <p>Découvrez tous les produits disponibles sur NEXORA.</p>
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
        <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
            <Search size={18} style={{ position: "absolute", left: 12, top: 10, color: "#64748b" }} />
            <input
              className="input"
              style={{ paddingLeft: 40 }}
              placeholder="Rechercher un produit..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select className="select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option>Toutes les catégories</option>
            {categories.map((cat) => <option key={cat}>{cat}</option>)}
          </select>
          <select className="select" value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
            <option>Tous les prix</option>
            <option value="0-10000">0 - 10 000 FCFA</option>
            <option value="10000-50000">10 000 - 50 000 FCFA</option>
            <option value="50000+">+50 000 FCFA</option>
          </select>
          <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="nouveaute">Nouveautés</option>
            <option value="prix_asc">Prix croissant</option>
            <option value="prix_desc">Prix décroissant</option>
          </select>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div style={{ background: "white", borderRadius: "12px", padding: "60px 40px", textAlign: "center", border: "1px solid #e7ebf1" }}>
          <ShoppingBag size={48} style={{ color: "#64748b", marginBottom: 16 }} />
          <h3 style={{ fontSize: "18px", marginBottom: 8 }}>Aucun produit trouvé</h3>
          <p className="muted">Aucun produit ne correspond à vos critères de recherche.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
          {visibleProducts.map((product) => {
            const imported = state.importedProducts.find((ip) => ip.productId === product.id);
            const isFavorite = state.favorites.includes(product.id);
            return (
              <div key={product.id} style={{ background: "white", borderRadius: "12px", overflow: "hidden", border: "1px solid #e7ebf1" }}>
                <div style={{ aspectRatio: "1", background: "#f5f7fa", position: "relative" }}>
                  {product.images?.[0] ? (
                    <img src={product.images[0]} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px" }}>
                      {product.emoji}
                    </div>
                  )}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    style={{
                      position: "absolute", top: 8, right: 8, background: "white", border: "none", borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                    }}
                  >
                    <Heart size={16} fill={isFavorite ? "#dc2626" : "none"} color={isFavorite ? "#dc2626" : "#64748b"} />
                  </button>
                </div>
                <div style={{ padding: "16px" }}>
                  <div style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", fontWeight: "600", marginBottom: 8 }}>
                    {product.category}
                  </div>
                  <h3 style={{ fontSize: "14px", fontWeight: "600", color: "#101d35", marginBottom: 8, lineHeight: "1.4" }}>
                    {imported?.customTitle || product.name}
                  </h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "12px", color: "#64748b", marginBottom: 8 }}>
                    <Store size={12} />
                    {imported?.sellerName || product.shop}
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: "700", color: "#2563eb", marginBottom: 12 }}>
                    {product.price.toLocaleString("fr-FR")} FCFA
                  </div>
                  <button className="btn btn-primary btn-sm" style={{ width: "100%" }}>
                    Voir le produit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
