"use client";
import { useState } from "react";
import { Order, OrderStatus, Role } from "@/lib/data";
import { X, Truck, Package, MapPin, Phone, Mail, Clock, CheckCircle2, AlertCircle, ChevronRight, Check } from "lucide-react";
import { getOrderStatusBadge, getStatusLabel } from "./OrderStatusBadge";
import OrderTimeline from "./OrderTimeline";

interface OrderDetailModalProps {
  order: Order;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (orderId: string, status: OrderStatus, notes?: string) => void;
  session: any;
}

export default function OrderDetailModal({
  order,
  isOpen,
  onClose,
  onUpdateStatus,
  session,
}: OrderDetailModalProps) {
  const [actionMenuOpen, setActionMenuOpen] = useState(false);

  if (!isOpen) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const canConfirm = order.status === "nouvelle" || order.status === "en_attente_confirmation";
  const canTransmit = order.status === "confirmee";
  const canCancel = order.status === "nouvelle" || order.status === "en_attente_confirmation" || order.status === "confirmee";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: "900px", maxHeight: "90vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            paddingBottom: "20px",
            borderBottom: "1px solid #e7ebf1",
          }}
        >
          <div>
            <h2 style={{ fontSize: "18px", marginBottom: "4px" }}>
              Commande {order.id}
            </h2>
            <div className="muted" style={{ fontSize: "12px" }}>
              Passée le {formatDate(order.createdAt)}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {getOrderStatusBadge(order.status)}
            <button
              onClick={onClose}
              style={{ border: 0, background: "none", cursor: "pointer" }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            overflowY: "auto",
            maxHeight: "calc(90vh - 120px)",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "16px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Package size={16} />
              Informations client
            </h3>
            <div
              style={{
                background: "#f5f7fa",
                padding: "16px",
                borderRadius: "8px",
                marginBottom: "20px",
              }}
            >
              <div style={{ marginBottom: "12px" }}>
                <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>
                  Nom complet
                </div>
                <div style={{ fontWeight: "600", fontSize: "14px" }}>
                  {order.deliveryAddress.fullName}
                </div>
              </div>
              <div style={{ marginBottom: "12px" }}>
                <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>
                  Téléphone
                </div>
                <div style={{ fontWeight: "500", fontSize: "14px" }}>
                  {order.deliveryAddress.phone}
                </div>
              </div>
              <div style={{ marginBottom: "12px" }}>
                <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>
                  Adresse de livraison
                </div>
                <div style={{ fontWeight: "500", fontSize: "14px" }}>
                  {order.deliveryAddress.address}
                </div>
              </div>
              <div style={{ marginBottom: order.deliveryAddress.instructions ? 12 : 0 }}>
                <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>
                  Ville
                </div>
                <div style={{ fontWeight: "500", fontSize: "14px" }}>
                  {order.deliveryAddress.city}
                </div>
              </div>
              {order.deliveryAddress.instructions && (
                <div>
                  <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>
                    Instructions
                  </div>
                  <div style={{ fontWeight: "500", fontSize: "14px", color: "#2563eb" }}>
                    {order.deliveryAddress.instructions}
                  </div>
                </div>
              )}
            </div>

            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "16px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Package size={16} />
              Produits commandés
            </h3>
            <div style={{ marginBottom: "20px" }}>
              {order.items.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "12px",
                    padding: "12px",
                    background: "#f5f7fa",
                    borderRadius: "8px",
                    marginBottom: index < order.items.length - 1 ? "12px" : 0,
                  }}
                >
                  {item.productImage ? (
                    <img
                      src={item.productImage}
                      alt=""
                      style={{
                        width: "60px",
                        height: "60px",
                        borderRadius: "6px",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "60px",
                        height: "60px",
                        borderRadius: "6px",
                        background: "#e5edfb",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "24px",
                      }}
                    >
                      📦
                    </div>
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: "600", fontSize: "14px", marginBottom: "4px" }}>
                      {item.productName}
                    </div>
                    <div className="muted" style={{ fontSize: "11px", marginBottom: "4px" }}>
                      {item.category} · Fournisseur: {item.supplierName}
                    </div>
                    <div style={{ display: "flex", gap: "16px", fontSize: "13px" }}>
                      <span>Qté: {item.quantity}</span>
                      <span>Prix: {item.sellerPrice.toLocaleString("fr-FR")} FCFA</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>
                      Sous-total
                    </div>
                    <div style={{ fontWeight: "700", fontSize: "16px" }}>
                      {(item.sellerPrice * item.quantity).toLocaleString("fr-FR")} FCFA
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "16px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Truck size={16} />
              Fournisseur
            </h3>
            <div
              style={{
                background: "#f5f7fa",
                padding: "16px",
                borderRadius: "8px",
              }}
            >
              <div style={{ marginBottom: "8px" }}>
                <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>
                  Fournisseur principal
                </div>
                <div style={{ fontWeight: "600", fontSize: "14px" }}>
                  {order.items[0]?.supplierName}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {order.supplierNotified ? (
                  <span className="status success" style={{ fontSize: "11px" }}>
                    <CheckCircle2 size={12} style={{ marginRight: 4 }} />
                    Notifié
                  </span>
                ) : (
                  <span className="status warning" style={{ fontSize: "11px" }}>
                    <AlertCircle size={12} style={{ marginRight: 4 }} />
                    En attente de notification
                  </span>
                )}
              </div>
              {order.trackingNumber && (
                <div style={{ marginTop: "8px" }}>
                  <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>
                    Numéro de suivi
                  </div>
                  <div style={{ fontWeight: "600", fontSize: "14px", color: "#2563eb" }}>
                    {order.trackingNumber}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "16px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Clock size={16} />
              Chronologie de la commande
            </h3>
            <OrderTimeline events={order.events} />

            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "16px",
                marginTop: "24px",
              }}
            >
              Informations financières
            </h3>
            <div
              style={{
                background: "#f5f7fa",
                padding: "16px",
                borderRadius: "8px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                  paddingBottom: "12px",
                  borderBottom: "1px solid #e7ebf1",
                }}
              >
                <span style={{ fontSize: "13px" }}>Montant total de la commande</span>
                <strong style={{ fontSize: "16px" }}>
                  {order.totalAmount.toLocaleString("fr-FR")} FCFA
                </strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                  paddingBottom: "12px",
                  borderBottom: "1px solid #e7ebf1",
                }}
              >
                <span style={{ fontSize: "13px" }}>Coût d'approvisionnement</span>
                <strong style={{ fontSize: "16px", color: "#64748b" }}>
                  {order.totalCost.toLocaleString("fr-FR")} FCFA
                </strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                  paddingBottom: "12px",
                  borderBottom: "1px solid #e7ebf1",
                }}
              >
                <span style={{ fontSize: "13px" }}>Frais de livraison</span>
                <strong style={{ fontSize: "16px" }}>
                  {order.deliveryFee.toLocaleString("fr-FR")} FCFA
                </strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                  paddingBottom: "12px",
                  borderBottom: "1px solid #e7ebf1",
                }}
              >
                <span style={{ fontSize: "13px" }}>Marge brute potentielle</span>
                <strong style={{ fontSize: "16px", color: "#16a34a" }}>
                  {order.margin.toLocaleString("fr-FR")} FCFA
                </strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontSize: "13px" }}>État du paiement</span>
                <span
                  className={`status ${
                    order.paymentStatus === "payee" ? "success" : "warning"
                  }`}
                >
                  {order.paymentStatus === "payee" ? "Payé" : "En attente"}
                </span>
              </div>
            </div>

            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "16px",
              }}
            >
              Actions disponibles
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {canConfirm && (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    onUpdateStatus(order.id, "confirmee", "Commande confirmée par le vendeur");
                  }}
                >
                  <Check size={15} />
                  Confirmer la commande
                </button>
              )}
              {canTransmit && (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    onUpdateStatus(
                      order.id,
                      "transmise_fournisseur",
                      "Commande transmise au fournisseur"
                    );
                  }}
                >
                  <Truck size={15} />
                  Transmettre au fournisseur
                </button>
              )}
              {canCancel && (
                <button
                  className="btn btn-outline"
                  style={{ color: "#dc2626", borderColor: "#fecaca" }}
                  onClick={() => {
                    if (confirm("Êtes-vous sûr de vouloir annuler cette commande ?")) {
                      onUpdateStatus(order.id, "annulee", "Commande annulée par le vendeur");
                    }
                  }}
                >
                  <X size={15} />
                  Annuler la commande
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
