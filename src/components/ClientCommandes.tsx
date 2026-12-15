"use client";
import { useState, useMemo } from "react";
import { Search, Filter, Eye, Package } from "lucide-react";
import { useApp } from "./Providers";

export default function ClientCommandes() {
  const { state } = useApp();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");

  const clientOrders = useMemo(() => {
    return state.orders.filter((o) => o.customerId === state.session?.id);
  }, [state.orders, state.session]);

  const filteredOrders = useMemo(() => {
    let filtered = clientOrders;
    if (query) {
      filtered = filtered.filter((o) =>
        o.id.toLowerCase().includes(query.toLowerCase()) ||
        o.customerName.toLowerCase().includes(query.toLowerCase())
      );
    }
    if (statusFilter !== "Tous") {
      filtered = filtered.filter((o) => o.status === statusFilter);
    }
    return filtered;
  }, [clientOrders, query, statusFilter]);

  const statusLabels: Record<string, string> = {
    nouvelle: "Nouvelle",
    confirmee: "Confirmée",
    en_preparation: "En préparation",
    expediee: "Expédiée",
    en_livraison: "En livraison",
    livree: "Livrée",
    annulee: "Annulée",
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mon espace</span>
          <h1>Mes commandes</h1>
          <p>Suivez l'état de vos commandes.</p>
        </div>
      </div>

      <div style={{ background: "white", borderRadius: "12px", padding: "20px", marginBottom: "24px", border: "1px solid #e7ebf1" }}>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <div style={{ position: "relative", flex: 1 }}>
            <Search size={18} style={{ position: "absolute", left: 12, top: 10, color: "#64748b" }} />
            <input className="input" style={{ paddingLeft: 40 }} placeholder="Rechercher une commande..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <select className="select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>Tous les statuts</option>
            <option>confirmee</option>
            <option>en_preparation</option>
            <option>expediee</option>
            <option>en_livraison</option>
            <option>livree</option>
            <option>annulee</option>
          </select>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div style={{ background: "white", borderRadius: "12px", padding: "60px 40px", textAlign: "center", border: "1px solid #e7ebf1" }}>
          <Package size={48} style={{ color: "#64748b", marginBottom: 16 }} />
          <h3 style={{ fontSize: "18px", marginBottom: 8 }}>Aucune commande</h3>
          <p className="muted">Vous n'avez pas encore passé de commande.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {filteredOrders.map((order) => (
            <div key={order.id} style={{ background: "white", borderRadius: "12px", padding: "20px", border: "1px solid #e7ebf1", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                {order.items[0]?.productImage ? (
                  <img src={order.items[0].productImage} alt="" style={{ width: 60, height: 60, borderRadius: 8, objectFit: "cover" }} />
                ) : (
                  <div style={{ width: 60, height: 60, borderRadius: 8, background: "#f5f7fa", display: "flex", alignItems: "center", justifyContent: "center" }}>📦</div>
                )}
                <div>
                  <div style={{ fontWeight: "600", fontSize: "14px" }}>{order.id}</div>
                  <div className="muted" style={{ fontSize: "13px" }}>{order.items[0]?.productName}</div>
                  <div className="muted" style={{ fontSize: "12px" }}>{order.sellerName} · {new Date(order.createdAt).toLocaleDateString("fr-FR")}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: "700", fontSize: "16px" }}>{order.totalAmount.toLocaleString("fr-FR")} FCFA</div>
                <div style={{ fontSize: "12px", padding: "4px 8px", borderRadius: 12, background: order.status === "livree" ? "#dcfce7" : "#fef3c7", color: order.status === "livree" ? "#16a34a" : "#d97706", display: "inline-block", marginTop: 4 }}>
                  {statusLabels[order.status] || order.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
