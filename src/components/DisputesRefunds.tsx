"use client";
import { useMemo, useState } from "react";
import { Search, Filter, AlertTriangle, CheckCircle, Eye, Download } from "lucide-react";
import { Dispute } from "@/lib/data";

interface DisputesRefundsProps {
  disputes: Dispute[];
  onViewDispute: (disputeId: string) => void;
  onResolveDispute: (disputeId: string, resolution: string, refundAmount?: number) => void;
}

export default function DisputesRefunds({
  disputes,
  onViewDispute,
  onResolveDispute,
}: DisputesRefundsProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("Tous");

  const filteredDisputes = useMemo(() => {
    let filtered = disputes;

    if (query) {
      filtered = filtered.filter(
        (d) =>
          d.id.toLowerCase().includes(query.toLowerCase()) ||
          d.orderId.toLowerCase().includes(query.toLowerCase()) ||
          d.customerName.toLowerCase().includes(query.toLowerCase()) ||
          d.reason.toLowerCase().includes(query.toLowerCase()),
      );
    }

    if (statusFilter !== "Tous") {
      filtered = filtered.filter((d) => d.status === statusFilter);
    }

    return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [disputes, query, statusFilter]);

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      ouvert: "error",
      en_investigation: "warning",
      resolu: "success",
      rejete: "muted",
      ferme: "muted",
    };
    const labels: Record<string, string> = {
      ouvert: "Ouvert",
      en_investigation: "En investigation",
      resolu: "Résolu",
      rejete: "Rejeté",
      ferme: "Fermé",
    };
    return <span className={`status ${colors[status]}`}>{labels[status]}</span>;
  };

  const getRefundStatusBadge = (status?: string) => {
    if (!status) return <span className="muted">—</span>;
    const colors: Record<string, string> = {
      en_attente: "warning",
      traite: "success",
      rejete: "muted",
    };
    const labels: Record<string, string> = {
      en_attente: "En attente",
      traite: "Traité",
      rejete: "Rejeté",
    };
    return <span className={`status ${colors[status]}`}>{labels[status]}</span>;
  };

  return (
    <div>
      <div className="toolbar">
        <div style={{ position: "relative" }}>
          <Search
            size={14}
            style={{
              position: "absolute",
              left: 10,
              top: 11,
              color: "#94a3b8",
            }}
          />
          <input
            className="input search-input"
            style={{ paddingLeft: 31 }}
            placeholder="Rechercher par ID, commande, client, raison..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="Tous">Tous statuts</option>
          <option value="ouvert">Ouvert</option>
          <option value="en_investigation">En investigation</option>
          <option value="resolu">Résolu</option>
          <option value="rejete">Rejeté</option>
          <option value="ferme">Fermé</option>
        </select>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setQuery("");
            setStatusFilter("Tous");
          }}
        >
          <Filter size={13} /> Réinitialiser
        </button>
        <span className="muted" style={{ fontSize: "11px", marginLeft: "auto" }}>
          {filteredDisputes.length} résultat(s)
        </span>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Litiges et remboursements</h3>
          <button className="btn btn-outline btn-sm">
            <Download size={13} /> Exporter
          </button>
        </div>
        {filteredDisputes.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID Litige</th>
                  <th>N° Commande</th>
                  <th>Client</th>
                  <th>Raison</th>
                  <th>Montant commande</th>
                  <th>Montant remboursement</th>
                  <th>Statut litige</th>
                  <th>Statut remboursement</th>
                  <th>Date création</th>
                  <th>Date résolution</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDisputes.map((dispute) => (
                  <tr key={dispute.id}>
                    <td>
                      <strong>{dispute.id}</strong>
                    </td>
                    <td>{dispute.orderId}</td>
                    <td>{dispute.customerName}</td>
                    <td>{dispute.reason}</td>
                    <td>{dispute.orderAmount.toLocaleString("fr-FR")} FCFA</td>
                    <td>{dispute.refundAmount ? dispute.refundAmount.toLocaleString("fr-FR") + " FCFA" : "—"}</td>
                    <td>{getStatusBadge(dispute.status)}</td>
                    <td>{getRefundStatusBadge(dispute.refundStatus)}</td>
                    <td>{new Date(dispute.createdAt).toLocaleDateString("fr-FR")}</td>
                    <td>{dispute.resolvedAt ? new Date(dispute.resolvedAt).toLocaleDateString("fr-FR") : "—"}</td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => onViewDispute(dispute.id)}
                          title="Voir détails"
                        >
                          <Eye size={12} />
                        </button>
                        {(dispute.status === "ouvert" || dispute.status === "en_investigation") && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              const resolution = prompt("Entrez la résolution du litige :");
                              if (resolution) {
                                const refundAmountStr = prompt("Montant du remboursement (FCFA) (laisser vide si aucun) :");
                                const refundAmount = refundAmountStr ? parseInt(refundAmountStr) : undefined;
                                onResolveDispute(dispute.id, resolution, refundAmount);
                              }
                            }}
                            title="Résoudre le litige"
                          >
                            <CheckCircle size={12} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <AlertTriangle size={25} />
            <strong>Aucun litige trouvé</strong>
            Modifiez vos filtres pour voir plus de résultats.
          </div>
        )}
      </div>

      <div className="content-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px", marginTop: "16px" }}>
        <div className="panel">
          <div className="panel-head">
            <h3>Statistiques des litiges</h3>
          </div>
          <div className="panel-body">
            <div style={{ display: "grid", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted" style={{ fontSize: "12px" }}>Litiges ouverts</span>
                <strong style={{ color: "#dc2626" }}>{disputes.filter((d) => d.status === "ouvert").length}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted" style={{ fontSize: "12px" }}>En investigation</span>
                <strong style={{ color: "#f59e0b" }}>{disputes.filter((d) => d.status === "en_investigation").length}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted" style={{ fontSize: "12px" }}>Résolus</span>
                <strong style={{ color: "#16a34a" }}>{disputes.filter((d) => d.status === "resolu").length}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted" style={{ fontSize: "12px" }}>Rejetés</span>
                <strong style={{ color: "#64748b" }}>{disputes.filter((d) => d.status === "rejete").length}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h3>Montants en litige</h3>
          </div>
          <div className="panel-body">
            <div style={{ display: "grid", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted" style={{ fontSize: "12px" }}>Total en litige</span>
                <strong>{disputes.filter((d) => d.status === "ouvert" || d.status === "en_investigation").reduce((sum, d) => sum + d.orderAmount, 0).toLocaleString("fr-FR")} FCFA</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted" style={{ fontSize: "12px" }}>Remboursements en attente</span>
                <strong>{disputes.filter((d) => d.refundStatus === "en_attente").reduce((sum, d) => sum + (d.refundAmount || 0), 0).toLocaleString("fr-FR")} FCFA</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted" style={{ fontSize: "12px" }}>Remboursements traités</span>
                <strong>{disputes.filter((d) => d.refundStatus === "traite").reduce((sum, d) => sum + (d.refundAmount || 0), 0).toLocaleString("fr-FR")} FCFA</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
