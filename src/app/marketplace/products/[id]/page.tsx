"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ShoppingCart, Star, Heart, ChevronLeft, ChevronRight, Store, Package, CheckCircle, AlertCircle } from "lucide-react";
import { Product } from "@/lib/data";
import { useApp } from "@/components/Providers";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { state, setState, toast } = useApp();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = state.products.find((p) => p.id === id);
  const imported = product ? state.importedProducts.find((ip) => ip.productId === product.id) : null;
  const isFavorite = state.favorites.includes(id);
  const isAvailable = product?.stock && product.stock > 0;

  if (!product) {
    return (
      <main className="container" style={{ padding: 60 }}>
        <div style={{ textAlign: "center" }}>
          <Package size={48} style={{ color: "#8995a5", marginBottom: 16 }} />
          <h3 style={{ fontSize: 18, marginBottom: 8 }}>Produit introuvable</h3>
          <p className="muted" style={{ marginBottom: 24 }}>Ce produit n'existe pas ou a été retiré.</p>
          <Link href="/marketplace" className="btn btn-primary">
            Retour à la marketplace
          </Link>
        </div>
      </main>
    );
  }

  const images = product.images || [];
  const subtotal = product.price * quantity;

  const addToCart = () => {
    setState({
      ...state,
      cart: [...state.cart, { id: product.id, name: product.name, price: product.price, qty: quantity, shop: product.shop }],
    });
    toast("Produit ajouté au panier");
  };

  const toggleFavorite = () => {
    const newFavorites = isFavorite
      ? state.favorites.filter((pid) => pid !== id)
      : [...state.favorites, id];
    setState({ ...state, favorites: newFavorites });
    toast(isFavorite ? "Retiré des favoris" : "Ajouté aux favoris");
  };

  return (
    <main className="container" style={{ padding: "35px 0 70px" }}>
      <Link href="/marketplace" className="text-link">
        <ArrowLeft size={13} style={{ display: "inline" }} /> Marketplace
      </Link>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 25 }}>
        <div>
          <div style={{ aspectRatio: 1, background: "#f5f7fa", borderRadius: 14, overflow: "hidden", position: "relative", marginBottom: 16 }}>
            {images.length > 0 ? (
              <img
                src={images[currentImageIndex]}
                alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90 }}>
                {product.emoji}
              </div>
            )}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                  style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setCurrentImageIndex((prev) => (prev + 1) % images.length)}
                  style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                >
                  <ChevronRight size={20} />
                </button>
                <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", background: "rgba(0,0,0,0.6)", color: "white", padding: "4px 12px", borderRadius: 12, fontSize: 12 }}>
                  {currentImageIndex + 1} / {images.length}
                </div>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  style={{ width: 60, height: 60, border: idx === currentImageIndex ? "2px solid #2563eb" : "2px solid transparent", borderRadius: 8, overflow: "hidden", cursor: "pointer", padding: 0 }}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <span className="eyebrow">{product.category}</span>
          <h1 style={{ fontSize: 32, margin: "10px 0" }}>{imported?.customTitle || product.name}</h1>
          
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#b17c16" }}>
              <Star size={16} fill="currentColor" />
              <span style={{ fontWeight: 600 }}>{product.rating}</span>
            </div>
            <span className="muted">·</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#64748b" }}>
              <Store size={16} />
              {imported?.sellerName || product.shop}
            </div>
          </div>

          <div className="price" style={{ fontSize: 28, margin: "22px 0" }}>
            {product.price.toLocaleString("fr-FR")} FCFA
          </div>

          <p className="muted" style={{ lineHeight: 1.8, marginBottom: 24 }}>
            {product.description || "Produit de qualité proposé par notre réseau de vendeurs partenaires."}
          </p>

          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 24 }}>
            {isAvailable ? (
              <>
                <span className="status success">Disponible</span>
                <span className="muted" style={{ fontSize: 11, marginLeft: 8 }}>Stock : {product.stock} unités</span>
              </>
            ) : (
              <span className="status" style={{ background: "#fee2e2", color: "#dc2626" }}>Indisponible</span>
            )}
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Quantité</label>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button className="btn btn-outline btn-sm" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span style={{ fontWeight: "600", minWidth: 40, textAlign: "center" }}>{quantity}</span>
              <button className="btn btn-outline btn-sm" onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
            <button
              className="btn btn-primary"
              onClick={addToCart}
              disabled={!isAvailable}
              style={{ flex: 1 }}
            >
              <ShoppingCart size={15} /> Ajouter au panier
            </button>
            <button
              className="btn btn-outline"
              onClick={toggleFavorite}
              style={{ flex: 1 }}
            >
              <Heart size={15} fill={isFavorite ? "#dc2626" : "none"} color={isFavorite ? "#dc2626" : undefined} />
              {isFavorite ? "Retirer" : "Favoris"}
            </button>
          </div>

          <div style={{ borderTop: "1px solid #e7ebf1", paddingTop: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>À propos de la boutique</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#e5edfb", display: "flex", alignItems: "center", justifyContent: "center", color: "#2457b8", fontWeight: 700, fontSize: 18 }}>
                {(imported?.sellerName || product.shop).charAt(0)}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{imported?.sellerName || product.shop}</div>
                <div className="muted" style={{ fontSize: 12 }}>Vendeur vérifié sur NEXORA</div>
              </div>
            </div>
            <Link
              href={`/boutiques/${imported?.sellerName?.toLowerCase().replace(/\s+/g, "-") || "boutique"}`}
              className="btn btn-outline btn-sm"
            >
              Visiter la boutique
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
