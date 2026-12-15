"use client";
import { Heart, Trash2, ShoppingBag, Store } from "lucide-react";
import { useApp } from "./Providers";

export default function ClientFavoris() {
  const { state } = useApp();
  const favoriteProducts = state.products.filter((p) => state.favorites.includes(p.id));

  const removeFavorite = (productId: string) => {
    // setState({ ...state, favorites: state.favorites.filter((id) => id !== productId) });
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mon espace</span>
          <h1>Mes favoris</h1>
          <p>Produits que vous avez enregistrés.</p>
        </div>
      </div>

      {favoriteProducts.length === 0 ? (
        <div style={{ background: "white", borderRadius: "12px", padding: "60px 40px", textAlign: "center", border: "1px solid #e7ebf1" }}>
          <Heart size={48} style={{ color: "#64748b", marginBottom: 16 }} />
          <h3 style={{ fontSize: "18px", marginBottom: 8 }}>Aucun favori</h3>
          <p className="muted">Vous n'avez pas encore ajouté de produits à vos favoris.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
          {favoriteProducts.map((product) => (
            <div key={product.id} style={{ background: "white", borderRadius: "12px", overflow: "hidden", border: "1px solid #e7ebf1" }}>
              <div style={{ aspectRatio: "1", background: "#f5f7fa" }}>
                {product.images?.[0] ? (
                  <img src={product.images[0]} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px" }}>{product.emoji}</div>
                )}
              </div>
              <div style={{ padding: "16px" }}>
                <h3 style={{ fontSize: "14px", fontWeight: "600", marginBottom: 8 }}>{product.name}</h3>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "12px", color: "#64748b", marginBottom: 8 }}>
                  <Store size={12} /> {product.shop}
                </div>
                <div style={{ fontSize: "18px", fontWeight: "700", color: "#2563eb", marginBottom: 12 }}>
                  {product.price.toLocaleString("fr-FR")} FCFA
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => removeFavorite(product.id)}>
                    <Trash2 size={13} />
                  </button>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                    <ShoppingBag size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
