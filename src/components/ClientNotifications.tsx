"use client";
import { Bell, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useApp } from "./Providers";

export default function ClientNotifications() {
  const { state } = useApp();
  const notifications = [
    { id: 1, type: "success", message: "Commande NX-2026118 confirmée", date: "Il y a 2 heures" },
    { id: 2, type: "info", message: "Votre commande est en préparation", date: "Il y a 5 heures" },
    { id: 3, type: "warning", message: "Stock faible pour Montre connectée", date: "Hier" },
  ];

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mon espace</span>
          <h1>Notifications</h1>
          <p>Restez informé de vos commandes et paiements.</p>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {notifications.map((notif) => (
          <div key={notif.id} style={{ background: "white", borderRadius: "12px", padding: "20px", border: "1px solid #e7ebf1", display: "flex", gap: 16, alignItems: "start" }}>
            <div style={{
              width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              background: notif.type === "success" ? "#dcfce7" : notif.type === "warning" ? "#fef3c7" : "#e5edfb"
            }}>
              {notif.type === "success" ? <CheckCircle size={20} style={{ color: "#16a34a" }} /> : notif.type === "warning" ? <AlertCircle size={20} style={{ color: "#d97706" }} /> : <Clock size={20} style={{ color: "#2457b8" }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: "600", fontSize: "14px", marginBottom: 4 }}>{notif.message}</div>
              <div className="muted" style={{ fontSize: "12px" }}>{notif.date}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
