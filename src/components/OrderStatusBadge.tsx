"use client";
import { OrderStatus } from "@/lib/data";

const statusLabels: Record<OrderStatus, string> = {
  nouvelle: "Nouvelle commande",
  en_attente_confirmation: "En attente de confirmation",
  confirmee: "Confirmée",
  en_attente_paiement_fournisseur: "En attente paiement fournisseur",
  transmise_fournisseur: "Transmise au fournisseur",
  en_preparation: "En préparation",
  expediee: "Expédiée",
  en_livraison: "En cours de livraison",
  livree: "Livrée",
  annulee: "Annulée",
};

const statusColors: Record<OrderStatus, string> = {
  nouvelle: "#3b82f6",
  en_attente_confirmation: "#f59e0b",
  confirmee: "#10b981",
  en_attente_paiement_fournisseur: "#f59e0b",
  transmise_fournisseur: "#8b5cf6",
  en_preparation: "#f97316",
  expediee: "#06b6d4",
  en_livraison: "#6366f1",
  livree: "#22c55e",
  annulee: "#ef4444",
};

export function getStatusLabel(status: OrderStatus): string {
  return statusLabels[status] || status;
}

export function getStatusColor(status: OrderStatus): string {
  return statusColors[status] || "#64748b";
}

export function getOrderStatusBadge(status: OrderStatus) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "4px 10px",
        borderRadius: "6px",
        fontSize: "11px",
        fontWeight: "600",
        background: `${getStatusColor(status)}15`,
        color: getStatusColor(status),
      }}
    >
      {status === "livree" && "✓ "}
      {status === "annulee" && "✕ "}
      {getStatusLabel(status)}
    </span>
  );
}
