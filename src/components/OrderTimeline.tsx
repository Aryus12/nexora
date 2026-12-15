"use client";
import { OrderEvent, OrderStatus } from "@/lib/data";
import { CheckCircle2, Clock, X, Circle } from "lucide-react";
import { getStatusLabel } from "./OrderStatusBadge";

interface OrderTimelineProps {
  events: OrderEvent[];
}

export default function OrderTimeline({ events }: OrderTimelineProps) {
  const statusIcons: Record<OrderStatus, any> = {
    nouvelle: Clock,
    en_attente_confirmation: Clock,
    confirmee: CheckCircle2,
    en_attente_paiement_fournisseur: Clock,
    transmise_fournisseur: CheckCircle2,
    en_preparation: Clock,
    expediee: CheckCircle2,
    en_livraison: Clock,
    livree: CheckCircle2,
    annulee: X,
  };

  return (
    <div style={{ position: "relative", paddingLeft: "20px" }}>
      <div
        style={{
          position: "absolute",
          left: "7px",
          top: "8px",
          bottom: "8px",
          width: "2px",
          background: "#e7ebf1",
        }}
      />
      {events.map((event, index) => {
        const Icon = statusIcons[event.status] || Circle;
        const isLast = index === events.length - 1;
        return (
          <div
            key={event.id}
            style={{
              position: "relative",
              marginBottom: isLast ? 0 : "16px",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "-17px",
                top: "2px",
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: "white",
                border: "2px solid #e7ebf1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1,
              }}
            >
              <Icon size={10} style={{ color: "#64748b" }} />
            </div>
            <div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  marginBottom: "4px",
                }}
              >
                {getStatusLabel(event.status)}
              </div>
              <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "2px" }}>
                {new Date(event.date).toLocaleDateString("fr-FR", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
              <div style={{ fontSize: "11px", color: "#64748b" }}>
                Par {event.author} ({event.authorRole})
              </div>
              {event.notes && (
                <div
                  style={{
                    fontSize: "11px",
                    color: "#2563eb",
                    marginTop: "4px",
                    fontStyle: "italic",
                  }}
                >
                  {event.notes}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
