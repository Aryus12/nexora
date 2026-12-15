"use client";
import { useState } from "react";
import { Plus, MapPin, Trash2, Edit3 } from "lucide-react";
import { useApp } from "./Providers";

export default function ClientAdresses() {
  const { state } = useApp();
  const [addresses] = useState<any[]>([
    { id: 1, name: "Domicile", recipient: "Aminata K.", phone: "+229 01 00 00 00", city: "Cotonou", quarter: "Akpakpa", address: "Rue 123, Immeuble ABC", instructions: "Sonner à l'interphone" },
  ]);

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mon espace</span>
          <h1>Mes adresses</h1>
          <p>Gérez vos adresses de livraison.</p>
        </div>
        <button className="btn btn-primary"><Plus size={15} /> Ajouter une adresse</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {addresses.map((addr) => (
          <div key={addr.id} style={{ background: "white", borderRadius: "12px", padding: "20px", border: "1px solid #e7ebf1" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MapPin size={18} style={{ color: "#2563eb" }} />
                <span style={{ fontWeight: "600" }}>{addr.name}</span>
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                <button className="btn btn-outline btn-sm"><Edit3 size={12} /></button>
                <button className="btn btn-outline btn-sm" style={{ color: "#dc2626", borderColor: "#dc2626" }}><Trash2 size={12} /></button>
              </div>
            </div>
            <div style={{ fontSize: "14px", marginBottom: 8 }}>{addr.recipient}</div>
            <div className="muted" style={{ fontSize: "13px", marginBottom: 4 }}>{addr.phone}</div>
            <div className="muted" style={{ fontSize: "13px", marginBottom: 4 }}>{addr.address}, {addr.quarter}</div>
            <div className="muted" style={{ fontSize: "13px" }}>{addr.city}</div>
            {addr.instructions && <div className="muted" style={{ fontSize: "12px", marginTop: 8, padding: "8px", background: "#f5f7fa", borderRadius: 6 }}>{addr.instructions}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
