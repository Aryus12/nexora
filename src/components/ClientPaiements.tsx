"use client";
import { CreditCard, Calendar } from "lucide-react";
import { useApp } from "./Providers";

export default function ClientPaiements() {
  const { state } = useApp();
  const clientOrders = state.orders.filter((o) => o.customerId === state.session?.id);

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mon espace</span>
          <h1>Paiements</h1>
          <p>Historique de vos transactions.</p>
        </div>
      </div>

      <div style={{ background: "white", borderRadius: "12px", border: "1px solid #e7ebf1" }}>
        {clientOrders.length === 0 ? (
          <div style={{ padding: "60px 40px", textAlign: "center" }}>
            <CreditCard size={48} style={{ color: "#64748b", marginBottom: 16 }} />
            <h3 style={{ fontSize: "18px", marginBottom: 8 }}>Aucune transaction</h3>
            <p className="muted">Vous n'avez pas encore effectué de paiement.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {clientOrders.map((order) => (
              <div key={order.id} style={{ padding: "20px", borderBottom: "1px solid #e7ebf1", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: "600", fontSize: "14px" }}>{order.id}</div>
                  <div className="muted" style={{ fontSize: "13px" }}>{new Date(order.createdAt).toLocaleDateString("fr-FR")}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: "700", fontSize: "16px" }}>{order.totalAmount.toLocaleString("fr-FR")} FCFA</div>
                  <div style={{ fontSize: "12px", padding: "4px 8px", borderRadius: 12, background: order.paymentStatus === "payee" ? "#dcfce7" : "#fef3c7", color: order.paymentStatus === "payee" ? "#16a34a" : "#d97706", display: "inline-block", marginTop: 4 }}>
                    {order.paymentStatus === "payee" ? "Payé" : "En attente"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
