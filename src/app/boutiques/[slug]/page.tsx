"use client";
import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { Search, ShoppingBag, Heart, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Share2, Copy, Check, ArrowLeft } from "lucide-react";
import { Product, Shop } from "@/lib/data";
import { useApp } from "@/components/Providers";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import Brand from "@/components/Brand";

export default function PublicShopPage() {
  const params = useParams();
  const router = useRouter();
  const { state } = useApp();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shop = useMemo(() => {
    return state.shops.find((s: Shop) => s.slug === params.slug);
  }, [state.shops, params.slug]);

  const visibleProducts = useMemo(() => {
    if (!shop) return [];
    const sellerProducts = state.products.filter((p) => p.shop === shop.name);
    const visibleImported = state.importedProducts.filter((ip) => ip.visible && ip.sellerName === shop.name);
    const visibleProductIds = visibleImported.map((ip) => ip.productId);
    let filtered = sellerProducts.filter((p) => visibleProductIds.includes(p.id));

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
  }, [state.products, state.importedProducts, shop, query, categoryFilter]);

  const categories = useMemo(() => {
    if (!shop) return [];
    return Array.from(
      new Set(
        state.importedProducts
          .filter((ip) => ip.visible && ip.sellerName === shop.name)
          .map((ip) => {
            const product = state.products.find((p) => p.id === ip.productId);
            return product?.category;
          })
          .filter(Boolean)
      )
    );
  }, [state.importedProducts, state.products, shop]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setDetailModalOpen(true);
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!shop) {
    return (
      <div style={{ minHeight: "100vh", background: "#f5f7fa", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", padding: "40px" }}>
          <ShoppingBag size={48} style={{ color: "#64748b", marginBottom: 16 }} />
          <h2 style={{ fontSize: "24px", marginBottom: 8 }}>Boutique non trouvée</h2>
          <p className="muted" style={{ marginBottom: 24 }}>
            Cette boutique n'existe pas ou a été désactivée.
          </p>
          <button className="btn btn-primary" onClick={() => router.push("/marketplace")}>
            <ArrowLeft size={15} />
            Retour à la marketplace
          </button>
        </div>
      </div>
    );
  }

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
          <button className="btn btn-outline btn-sm" onClick={() => router.push("/marketplace")}>
            <ArrowLeft size={13} />
            Retour
          </button>
          <Brand />
          <button className="btn btn-outline btn-sm" onClick={handleShare}>
            {copied ? (
              <>
                <Check size={13} />
                Copié
              </>
            ) : (
              <>
                <Share2 size={13} />
                Partager
              </>
            )}
          </button>
        </div>
      </header>

      <div
        style={{
          background: `linear-gradient(135deg, ${shop.theme?.primaryColor || "#2563eb"} 0%, ${shop.theme?.accentColor || "#13b8a6"} 100%)`,
          padding: "60px 24px",
          color: "white",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 24 }}>
            {shop.logo ? (
              <img
                src={shop.logo}
                alt={shop.name}
                style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover", border: "4px solid white" }}
              />
            ) : (
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: shop.theme?.primaryColor || "#2563eb",
                  fontSize: "32px",
                  fontWeight: "700",
                  border: "4px solid white",
                }}
              >
                {shop.name.charAt(0)}
              </div>
            )}
            <div>
              <h1 style={{ fontSize: "32px", fontWeight: "700", margin: 0 }}>{shop.name}</h1>
              <p style={{ fontSize: "16px", opacity: 0.9, margin: "8px 0 0" }}>{shop.description}</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 24, fontSize: "14px" }}>
            {shop.contactPhone && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Phone size={18} />
                <span>{shop.contactPhone}</span>
              </div>
            )}
            {shop.contactEmail && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Mail size={18} />
                <span>{shop.contactEmail}</span>
              </div>
            )}
            {shop.address && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MapPin size={18} />
                <span>{shop.address}, {shop.city}</span>
              </div>
            )}
          </div>
        </div>
      </div>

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
                {shop.contactPhone && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "13px" }}>
                    <Phone size={16} style={{ color: "#64748b" }} />
                    <span>{shop.contactPhone}</span>
                  </div>
                )}
                {shop.contactEmail && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "13px" }}>
                    <Mail size={16} style={{ color: "#64748b" }} />
                    <span>{shop.contactEmail}</span>
                  </div>
                )}
                {shop.address && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "13px" }}>
                    <MapPin size={16} style={{ color: "#64748b" }} />
                    <span>{shop.address}</span>
                  </div>
                )}
              </div>
              {shop.socialLinks && (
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
            <div style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="muted" style={{ fontSize: "13px" }}>
                {visibleProducts.length} produit(s)
              </span>
              <div style={{ position: "relative" }}>
                <Search size={18} style={{ position: "absolute", left: 12, top: 10, color: "#64748b" }} />
                <input
                  className="input"
                  style={{ paddingLeft: 36, width: 250 }}
                  placeholder="Rechercher..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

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
                <p style={{ color: "#64748b" }}>
                  Cette boutique n'a pas encore de produits visibles.
                </p>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                  gap: "20px",
                }}
              >
                {visibleProducts.map((product) => {
                  const imported = state.importedProducts.find((ip) => ip.productId === product.id);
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
                            color: shop.theme?.primaryColor || "#2563eb",
                          }}
                        >
                          {product.price.toLocaleString("fr-FR")} FCFA
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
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
          isPublic={true}
        />
      )}
    </div>
  );
}
