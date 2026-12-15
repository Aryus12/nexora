"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, Heart, Star, ArrowLeft, Filter, TrendingUp, Store } from "lucide-react";
import Brand from "./Brand";
import { Product } from "@/lib/data";
import { useApp } from "./Providers";

export default function Marketplace() {
  const { state, setState, toast } = useApp();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");
  const [priceFilter, setPriceFilter] = useState("Tous");
  const [shopFilter, setShopFilter] = useState("Toutes");
  const [sortBy, setSortBy] = useState("nouveaute");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const visibleProducts = useMemo(() => {
    const visibleImported = state.importedProducts.filter((ip) => ip.visible);
    const visibleProductIds = visibleImported.map((ip) => ip.productId);
    let filtered = state.products.filter((p) => visibleProductIds.includes(p.id));

    if (query) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.shop.toLowerCase().includes(query.toLowerCase())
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

    if (shopFilter !== "Toutes") {
      filtered = filtered.filter((p) => p.shop === shopFilter);
    }

    if (sortBy === "prix_asc") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === "prix_desc") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === "nouveaute") {
      filtered = [...filtered].sort((a, b) => {
        const dateA = a.publishedDate ? new Date(a.publishedDate).getTime() : 0;
        const dateB = b.publishedDate ? new Date(b.publishedDate).getTime() : 0;
        return dateB - dateA;
      });
    }

    return filtered;
  }, [state.products, state.importedProducts, query, categoryFilter, priceFilter, shopFilter, sortBy]);

  const categories = Array.from(new Set(state.products.map((p) => p.category)));
  const shops = Array.from(new Set(state.products.map((p) => p.shop)));

  const totalPages = Math.ceil(visibleProducts.length / itemsPerPage);
  const paginatedProducts = visibleProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const addToCart = (productId: string) => {
    const product = state.products.find((p) => p.id === productId);
    if (product) {
      setState({
        ...state,
        cart: [...state.cart, { id: productId, name: product.name, price: product.price, qty: 1, shop: product.shop }],
      });
      toast("Produit ajouté au panier");
    }
  };

  const toggleFavorite = (productId: string) => {
    const isFavorite = state.favorites.includes(productId);
    const newFavorites = isFavorite
      ? state.favorites.filter((id) => id !== productId)
      : [...state.favorites, productId];
    setState({ ...state, favorites: newFavorites });
    toast(isFavorite ? "Retiré des favoris" : "Ajouté aux favoris");
  };

  return (
    <>
      <header className="site-header">
        <div className="container" style={{ display: "flex", alignItems: "center" }}>
          <Brand />
          <div className="navlinks">
            <Link href="/">Accueil</Link>
            <Link href="/marketplace" style={{ color: "#2563eb" }}>Marketplace</Link>
          </div>
          <div className="header-actions">
            <Link className="btn btn-outline btn-sm" href="/auth/login">
              Mon espace
            </Link>
            <Link className="btn btn-primary btn-sm" href="/panier">
              <ShoppingCart size={14} /> Panier ({state.cart.length})
            </Link>
          </div>
        </div>
      </header>

      <main className="container" style={{ padding: "42px 0 70px" }}>
        <Link href="/" className="text-link">
          <ArrowLeft size={13} style={{ display: "inline" }} /> Retour à l'accueil
        </Link>

        <div style={{ margin: "25px 0 28px" }}>
          <span className="eyebrow">Découvrir</span>
          <h1 style={{ fontSize: 34, margin: "8px 0" }}>Découvrez nos produits</h1>
          <p className="muted">
            Explorez les produits proposés par les boutiques de notre réseau de vendeurs.
          </p>
        </div>

        <div className="toolbar">
          <div style={{ position: "relative", flex: 1, maxWidth: 420 }}>
            <Search size={15} style={{ position: "absolute", left: 12, top: 12, color: "#8995a5" }} />
            <input
              className="input"
              style={{ width: "100%", paddingLeft: 36 }}
              placeholder="Rechercher un produit, une boutique..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select className="select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option>Toutes les catégories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select className="select" value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
            <option>Tous les prix</option>
            <option value="0-10000">0 - 10 000 FCFA</option>
            <option value="10000-50000">10 000 - 50 000 FCFA</option>
            <option value="50000+">+50 000 FCFA</option>
          </select>
          <select className="select" value={shopFilter} onChange={(e) => setShopFilter(e.target.value)}>
            <option>Toutes les boutiques</option>
            {shops.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="nouveaute">Nouveautés</option>
            <option value="prix_asc">Prix croissant</option>
            <option value="prix_desc">Prix décroissant</option>
          </select>
        </div>

        {paginatedProducts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 40px" }}>
            <ShoppingCart size={48} style={{ color: "#8995a5", marginBottom: 16 }} />
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Aucun produit trouvé</h3>
            <p className="muted">Aucun produit ne correspond à vos critères de recherche.</p>
          </div>
        ) : (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
              {paginatedProducts.map((product) => {
                const imported = state.importedProducts.find((ip) => ip.productId === product.id);
                const isFavorite = state.favorites.includes(product.id);
                const isAvailable = product.stock > 0;

                return (
                  <div key={product.id} style={{ background: "white", borderRadius: 12, overflow: "hidden", border: "1px solid #e7ebf1", transition: "transform 0.2s, box-shadow 0.2s" }}>
                    <div style={{ aspectRatio: "1", background: "#f5f7fa", position: "relative" }}>
                      {product.images?.[0] ? (
                        <img src={product.images[0]} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      ) : (
                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>
                          {product.emoji}
                        </div>
                      )}
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        style={{
                          position: "absolute", top: 12, right: 12, background: "white", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                        }}
                      >
                        <Heart size={18} fill={isFavorite ? "#dc2626" : "none"} color={isFavorite ? "#dc2626" : "#64748b"} />
                      </button>
                      {!isAvailable && (
                        <div style={{ position: "absolute", top: 12, left: 12, padding: "4px 8px", borderRadius: 12, fontSize: 11, fontWeight: 600, background: "#fee2e2", color: "#dc2626" }}>
                          Indisponible
                        </div>
                      )}
                    </div>
                    <div style={{ padding: 20 }}>
                      <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", fontWeight: 600, marginBottom: 8 }}>
                        {product.category}
                      </div>
                      <h3 style={{ fontSize: 16, fontWeight: 600, color: "#101d35", marginBottom: 8, lineHeight: 1.4 }}>
                        {imported?.customTitle || product.name}
                      </h3>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#64748b", marginBottom: 12 }}>
                        <Store size={14} />
                        {imported?.sellerName || product.shop}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                        <div style={{ fontSize: 20, fontWeight: 700, color: "#2563eb" }}>
                          {product.price.toLocaleString("fr-FR")} FCFA
                        </div>
                        {product.rating && (
                          <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13 }}>
                            <Star size={14} fill="#f59e0b" color="#f59e0b" />
                            <span style={{ fontWeight: 600 }}>{product.rating}</span>
                          </div>
                        )}
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          className="btn btn-outline btn-sm"
                          style={{ flex: 1 }}
                          onClick={() => addToCart(product.id)}
                          disabled={!isAvailable}
                        >
                          <ShoppingCart size={14} />
                        </button>
                        <Link
                          className="btn btn-primary btn-sm"
                          style={{ flex: 1 }}
                          href={`/marketplace/products/${product.id}`}
                        >
                          Voir le produit
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 32 }}>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  Précédent
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    className={`btn btn-sm ${currentPage === page ? "btn-primary" : "btn-outline"}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Suivant
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
}
