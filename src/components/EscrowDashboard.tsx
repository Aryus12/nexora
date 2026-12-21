"use client";
import { useMemo } from "react";
import {
  Wallet,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { EscrowAccount, Distribution, Dispute, FinancialSummary } from "@/lib/data";

interface EscrowDashboardProps {
  escrowAccounts: EscrowAccount[];
  distributions: Distribution[];
  disputes: Dispute[];
  onNavigate: (section: string) => void;
}

export default function EscrowDashboard({
  escrowAccounts,
  distributions,
  disputes,
  onNavigate,
}: EscrowDashboardProps) {
  const summary = useMemo<FinancialSummary>(() => {
    const totalReceived = escrowAccounts.reduce((sum, e) => sum + e.totalAmount, 0);
    const totalBlocked = escrowAccounts
      .filter((e) => e.status === "fonds_bloques")
      .reduce((sum, e) => sum + e.totalAmount, 0);
    const totalAvailable = escrowAccounts
      .filter((e) => e.status === "eligible_distribution")
      .reduce((sum, e) => sum + e.totalAmount, 0);
    const totalPaidToSuppliers = distributions
      .filter((d) => d.beneficiaryType === "fournisseur" && d.status === "termine")
      .reduce((sum, d) => sum + d.amount, 0);
    const totalPaidToSellers = distributions
      .filter((d) => d.beneficiaryType === "vendeur" && d.status === "termine")
      .reduce((sum, d) => sum + d.amount, 0);
    const totalPaidToDeliveryDrivers = distributions
      .filter((d) => d.beneficiaryType === "livreur" && d.status === "termine")
      .reduce((sum, d) => sum + d.amount, 0);
    const totalNexoraCommission = escrowAccounts.reduce(
      (sum, e) => sum + e.nexoraCommission,
      0,
    );
    const pendingDistributions = distributions.filter(
      (d) => d.status === "en_attente" || d.status === "en_cours",
    ).length;
    const completedDistributions = distributions.filter(
      (d) => d.status === "termine",
    ).length;
    const partialDistributions = escrowAccounts.filter(
      (e) => e.status === "partiellement_distribue",
    ).length;
    const disputedOrders = disputes.filter(
      (d) => d.status === "ouvert" || d.status === "en_investigation",
    ).length;

    return {
      totalReceived,
      totalBlocked,
      totalAvailable,
      totalPaidToSuppliers,
      totalPaidToSellers,
      totalPaidToDeliveryDrivers,
      totalNexoraCommission,
      pendingDistributions,
      completedDistributions,
      partialDistributions,
      disputedOrders,
    };
  }, [escrowAccounts, distributions, disputes]);

  const stats = [
    {
      label: "Total des paiements reçus",
      value: `${summary.totalReceived.toLocaleString("fr-FR")} FCFA`,
      change: "+14,2%",
      icon: Wallet,
      color: "#2563eb",
    },
    {
      label: "Fonds bloqués",
      value: `${summary.totalBlocked.toLocaleString("fr-FR")} FCFA`,
      change: `${escrowAccounts.filter((e) => e.status === "fonds_bloques").length} commandes`,
      icon: Clock,
      color: "#f59e0b",
    },
    {
      label: "Fonds disponibles à distribuer",
      value: `${summary.totalAvailable.toLocaleString("fr-FR")} FCFA`,
      change: `${escrowAccounts.filter((e) => e.status === "eligible_distribution").length} commandes`,
      icon: CheckCircle,
      color: "#16a34a",
    },
    {
      label: "Total versé aux fournisseurs",
      value: `${summary.totalPaidToSuppliers.toLocaleString("fr-FR")} FCFA`,
      change: `${distributions.filter((d) => d.beneficiaryType === "fournisseur" && d.status === "termine").length} paiements`,
      icon: TrendingUp,
      color: "#2563eb",
    },
    {
      label: "Total versé aux vendeurs",
      value: `${summary.totalPaidToSellers.toLocaleString("fr-FR")} FCFA`,
      change: `${distributions.filter((d) => d.beneficiaryType === "vendeur" && d.status === "termine").length} paiements`,
      icon: TrendingUp,
      color: "#2563eb",
    },
    {
      label: "Total versé aux livreurs",
      value: `${summary.totalPaidToDeliveryDrivers.toLocaleString("fr-FR")} FCFA`,
      change: `${distributions.filter((d) => d.beneficiaryType === "livreur" && d.status === "termine").length} paiements`,
      icon: TrendingUp,
      color: "#2563eb",
    },
    {
      label: "Commissions NEXORA",
      value: `${summary.totalNexoraCommission.toLocaleString("fr-FR")} FCFA`,
      change: "Revenus plateforme",
      icon: Wallet,
      color: "#7c3aed",
    },
    {
      label: "Distributions en attente",
      value: summary.pendingDistributions.toString(),
      change: "À traiter",
      icon: Clock,
      color: "#f59e0b",
    },
    {
      label: "Distributions terminées",
      value: summary.completedDistributions.toString(),
      change: "Succès",
      icon: CheckCircle,
      color: "#16a34a",
    },
    {
      label: "Distributions partielles",
      value: summary.partialDistributions.toString(),
      change: "En cours",
      icon: AlertTriangle,
      color: "#f59e0b",
    },
    {
      label: "Commandes en litige",
      value: summary.disputedOrders.toString(),
      change: "Attention requise",
      icon: AlertTriangle,
      color: "#dc2626",
    },
  ];

  const quickActions = [
    { label: "Voir les fonds bloqués", section: "fonds-bloques" },
    { label: "Commandes à distribuer", section: "commandes-distribuer" },
    { label: "Distributions en attente", section: "distributions-attente" },
    { label: "Paiement direct", section: "paiement-direct" },
    { label: "Paiements fournisseurs", section: "paiements-fournisseurs" },
    { label: "Paiements vendeurs", section: "paiements-vendeurs" },
    { label: "Paiements livreurs", section: "paiements-livreurs" },
    { label: "Historique des distributions", section: "historique-distributions" },
    { label: "Litiges et remboursements", section: "litiges-remboursements" },
  ];

  return (
    <div>
      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px", marginBottom: "24px" }}>
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="stat-card"
              style={{
                background: "white",
                borderRadius: "8px",
                padding: "16px",
                border: "1px solid #e7ebf1",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: `${stat.color}15`, display: "grid", placeItems: "center" }}>
                  <Icon size={18} style={{ color: stat.color }} />
                </div>
                <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "500" }}>{stat.label}</span>
              </div>
              <strong style={{ fontSize: "20px", fontWeight: "700", color: "#101d35", display: "block", marginBottom: "4px" }}>{stat.value}</strong>
              <span style={{ fontSize: "11px", color: "#64748b" }}>{stat.change}</span>
            </div>
          );
        })}
      </div>

      <div className="content-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px", marginBottom: "24px" }}>
        <div className="panel">
          <div className="panel-head">
            <h3>Évolution des encaissements et distributions</h3>
            <div style={{ display: "flex", gap: "8px" }}>
              <button className="btn btn-outline btn-sm" onClick={() => {}}>
                <Download size={13} /> Exporter
              </button>
            </div>
          </div>
          <div className="panel-body">
            <div style={{ display: "flex", alignItems: "end", gap: "8px", height: "180px", marginBottom: "12px" }}>
              {[28, 42, 35, 58, 48, 72, 62, 85, 74, 95, 82, 100].map((v, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      background: i === 11 ? "#2563eb" : "#dbe6f6",
                      height: `${v}%`,
                      borderRadius: "4px 4px 0 0",
                      minHeight: "20px",
                    }}
                  />
                  <div
                    style={{
                      height: `${v * 0.7}%`,
                      background: i === 11 ? "#16a34a" : "#dcfce7",
                      borderRadius: "0 0 4px 4px",
                      minHeight: "12px",
                    }}
                  />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#8a96a6", marginTop: "8px" }}>
              <span>Jan</span>
              <span>Fév</span>
              <span>Mar</span>
              <span>Avr</span>
              <span>Mai</span>
              <span>Juin</span>
              <span>Juil</span>
              <span>Aoû</span>
              <span>Sep</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Déc</span>
            </div>
            <div style={{ display: "flex", gap: "20px", marginTop: "16px", fontSize: "11px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "12px", height: "12px", background: "#2563eb", borderRadius: "2px" }} />
                <span className="muted">Encaissements</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "12px", height: "12px", background: "#16a34a", borderRadius: "2px" }} />
                <span className="muted">Distributions</span>
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h3>Actions rapides</h3>
          </div>
          <div className="panel-body" style={{ display: "grid", gap: "8px" }}>
            {quickActions.map((action) => (
              <button
                key={action.section}
                className="btn btn-outline"
                style={{ justifyContent: "space-between", fontSize: "12px" }}
                onClick={() => onNavigate(action.section)}
              >
                {action.label}
                <ArrowUpRight size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Répartition par statut de séquestre</h3>
        </div>
        <div className="panel-body">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
            {[
              { label: "Fonds bloqués", count: escrowAccounts.filter((e) => e.status === "fonds_bloques").length, color: "#f59e0b" },
              { label: "Éligibles à distribution", count: escrowAccounts.filter((e) => e.status === "eligible_distribution").length, color: "#16a34a" },
              { label: "En cours de distribution", count: escrowAccounts.filter((e) => e.status === "en_cours_distribution").length, color: "#2563eb" },
              { label: "Partiellement distribués", count: escrowAccounts.filter((e) => e.status === "partiellement_distribue").length, color: "#8b5cf6" },
              { label: "Totalement distribués", count: escrowAccounts.filter((e) => e.status === "totalement_distribue").length, color: "#10b981" },
              { label: "En litige", count: escrowAccounts.filter((e) => e.status === "en_litige").length, color: "#dc2626" },
              { label: "Remboursés", count: escrowAccounts.filter((e) => e.status === "rembourse").length, color: "#64748b" },
            ].map((item, i) => (
              <div key={i} style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: `1px solid ${item.color}30` }}>
                <div style={{ fontSize: "24px", fontWeight: "700", color: item.color, marginBottom: "4px" }}>{item.count}</div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
