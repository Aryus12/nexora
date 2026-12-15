"use client";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useApp } from "./Providers";

export default function ClientPanier() {
  const { state } = useApp();

  const cartItems = state.cart || [];
  const subtotal = cartItems.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 2000;
  const total = subtotal + deliveryFee;

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mon espace</span>
          <h1>Mon panier</h1>
          <p>Gérez vos articles avant de passer commande.</p>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div style={{ background: "white", borderRadius: "12px", padding: "60px 40px", textAlign: "center", border: "1px solid #e7ebf1" }}>
          <ShoppingBag size={48} style={{ color: "#64748b", marginBottom: 16 }} />
          <h3 style={{ fontSize: "18px", marginBottom: 8 }}>Panier vide</h3>
          <p className="muted">Votre panier est actuellement vide.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {cartItems.map((item: any, index: number) => (
              <div key={index} style={{ background: "white", borderRadius: "12px", padding: "20px", border: "1px solid #e7ebf1", display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{ width: 80, height: 80, borderRadius: 8, background: "#f5f7fa", overflow: "hidden" }}>
                  {item.image ? <img src={item.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px" }}>📦</div>}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: "14px", fontWeight: "600", marginBottom: 4 }}>{item.name}</h3>
                  <div className="muted" style={{ fontSize: "12px", marginBottom: 8 }}>{item.shop}</div>
                  <div style={{ fontSize: "16px", fontWeight: "700", color: "#2563eb" }}>{item.price.toLocaleString("fr-FR")} FCFA</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button className="btn btn-outline btn-sm" style={{ width: 32, height: 32, padding: 0 }}><Minus size={14} /></button>
                  <span style={{ fontWeight: "600", minWidth: 32, textAlign: "center" }}>{item.quantity}</span>
                  <button className="btn btn-outline btn-sm" style={{ width: 32, height: 32, padding: 0 }}><Plus size={14} /></button>
                </div>
                <button className="btn btn-outline btn-sm" style={{ color: "#dc2626", borderColor: "#dc2626" }}><Trash2 size={14} /></button>
              </div>
            ))}
          </div>

          <div style={{ background: "white", borderRadius: "12px", padding: "24px", border: "1px solid #e7ebf1", height: "fit-content" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: 20 }}>Récapitulatif</h3>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span className="muted">Sous-total</span>
              <span style={{ fontWeight: "600" }}>{subtotal.toLocaleString("fr-FR")} FCFA</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span className="muted">Frais de livraison</span>
              <span style={{ fontWeight: "600" }}>{deliveryFee.toLocaleString("fr-FR")} FCFA</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, paddingTop: 16, borderTop: "1px solid #e7ebf1" }}>
              <span style={{ fontWeight: "700", fontSize: "16px" }}>Total</span>
              <span style={{ fontWeight: "700", fontSize: "16px", color: "#2563eb" }}>{total.toLocaleString("fr-FR")} FCFA</span>
            </div>
            <button className="btn btn-primary" style={{ width: "100%" }}>Passer la commande</button>
          </div>
        </div>
      )}
    </div>
  );
}
