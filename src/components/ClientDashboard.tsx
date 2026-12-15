"use client";
import { ShoppingBag, Package, Heart, Clock, CheckCircle, TrendingUp, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useApp } from "./Providers";

export default function ClientDashboard() {
  const { state } = useApp();
  const router = useRouter();

  const clientOrders = state.orders.filter((o) => o.customerId === state.session?.id);
  const totalOrders = clientOrders.length;
  const inProgressOrders = clientOrders.filter((o) => 
    o.status === "confirmee" || o.status === "en_preparation" || o.status === "expediee" || o.status === "en_livraison"
  ).length;
  const deliveredOrders = clientOrders.filter((o) => o.status === "livree").length;
  const favoriteCount = state.favorites.length;

  const recentOrders = clientOrders.slice(0, 5);

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mon espace</span>
          <h1>Bienvenue, {state.session?.name || "Client"} !</h1>
          <p>Voici un aperçu de votre activité sur NEXORA.</p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
          marginBottom: "18px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              background: "#e5edfb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ShoppingBag size={16} style={{ color: "#2457b8" }} />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", marginBottom: 2 }}>Commandes totales</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#101d35" }}>
              {totalOrders}
            </div>
          </div>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              background: "#fef3c7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Clock size={16} style={{ color: "#d97706" }} />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", marginBottom: 2 }}>En cours</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#101d35" }}>
              {inProgressOrders}
            </div>
          </div>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              background: "#dcfce7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <CheckCircle size={16} style={{ color: "#16a34a" }} />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", marginBottom: 2 }}>Livrées</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#101d35" }}>
              {deliveredOrders}
            </div>
          </div>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              background: "#fee2e2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Heart size={16} style={{ color: "#dc2626" }} />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", marginBottom: 2 }}>Favoris</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#101d35" }}>
              {favoriteCount}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "24px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "24px",
            border: "1px solid #e7ebf1",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "600" }}>Dernières commandes</h3>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => router.push("/client/commandes")}
            >
              Voir tout
            </button>
          </div>

          {recentOrders.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <Package size={48} style={{ color: "#64748b", marginBottom: 16 }} />
              <p className="muted">Aucune commande récente</p>
              <button
                className="btn btn-primary"
                style={{ marginTop: 16 }}
                onClick={() => router.push("/marketplace")}
              >
                Découvrir les produits
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  style={{
                    padding: "16px",
                    background: "#f5f7fa",
                    borderRadius: "8px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: "600", fontSize: "14px" }}>{order.id}</div>
                    <div className="muted" style={{ fontSize: "12px" }}>
                      {order.items[0]?.productName} · {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: "700", fontSize: "14px" }}>
                      {order.totalAmount.toLocaleString("fr-FR")} FCFA
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        padding: "2px 8px",
                        borderRadius: "12px",
                        background: order.status === "livree" ? "#dcfce7" : "#fef3c7",
                        color: order.status === "livree" ? "#16a34a" : "#d97706",
                        display: "inline-block",
                      }}
                    >
                      {order.status === "livree" ? "Livrée" : "En cours"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            background: "linear-gradient(135deg, #2563eb 0%, #13b8a6 100%)",
            borderRadius: "12px",
            padding: "24px",
            color: "white",
          }}
        >
          <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "12px" }}>
            Découvrir NEXORA
          </h3>
          <p style={{ fontSize: "13px", opacity: 0.9, marginBottom: "20px" }}>
            Explorez notre catalogue de produits provenant des meilleurs vendeurs de la plateforme.
          </p>
          <button
            className="btn"
            style={{
              background: "white",
              color: "#2563eb",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
            onClick={() => router.push("/marketplace")}
          >
            <TrendingUp size={15} />
            Explorer les produits
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
