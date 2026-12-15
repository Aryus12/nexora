"use client";
import { useMemo, useState } from "react";
import { Search, Filter, Download, FileText, Eye } from "lucide-react";
import { Distribution, DistributionStatus } from "@/lib/data";

interface DistributionHistoryProps {
  distributions: Distribution[];
}

export default function DistributionHistory({ distributions }: DistributionHistoryProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<DistributionStatus | "Tous">("Tous" as DistributionStatus | "Tous");
  const [beneficiaryFilter, setBeneficiaryFilter] = useState("Tous");
  const [methodFilter, setMethodFilter] = useState("Tous");

  const beneficiaries = useMemo(() => {
    return Array.from(new Set(distributions.map((d) => d.beneficiaryName)));
  }, [distributions]);

  const methods = useMemo(() => {
    return Array.from(new Set(distributions.map((d) => d.method)));
  }, [distributions]);

  const filteredDistributions = useMemo(() => {
    let filtered = distributions;

    if (query) {
      filtered = filtered.filter(
        (d) =>
          d.id.toLowerCase().includes(query.toLowerCase()) ||
          d.orderId.toLowerCase().includes(query.toLowerCase()) ||
          d.beneficiaryName.toLowerCase().includes(query.toLowerCase()) ||
          (d.reference || "").toLowerCase().includes(query.toLowerCase()),
      );
    }

    if (statusFilter !== "Tous") {
      filtered = filtered.filter((d) => d.status === statusFilter);
    }

    if (beneficiaryFilter !== "Tous") {
      filtered = filtered.filter((d) => d.beneficiaryName === beneficiaryFilter);
    }

    if (methodFilter !== "Tous") {
      filtered = filtered.filter((d) => d.method === methodFilter);
    }

    return filtered.sort((a, b) => new Date(b.initiatedAt).getTime() - new Date(a.initiatedAt).getTime());
  }, [distributions, query, statusFilter, beneficiaryFilter, methodFilter]);

  const getStatusBadge = (status: DistributionStatus) => {
    const colors: Record<DistributionStatus, string> = {
      en_attente: "warning",
      en_cours: "info",
      termine: "success",
      echoue: "error",
      annule: "muted",
    };
    const labels: Record<DistributionStatus, string> = {
      en_attente: "En attente",
      en_cours: "En cours",
      termine: "Terminé",
      echoue: "Échoué",
      annule: "Annulé",
    };
    return <span className={`status ${colors[status]}`}>{labels[status]}</span>;
  };

  const exportToCSV = () => {
    const headers = ["ID Transaction", "N° Commande", "Bénéficiaire", "Type", "Montant (FCFA)", "Méthode", "Référence", "Statut", "Date", "Administrateur"];
    const rows = filteredDistributions.map((d) => [
      d.id,
      d.orderId,
      d.beneficiaryName,
      d.beneficiaryType,
      d.amount,
      d.method,
      d.reference || "—",
      d.status,
      d.initiatedAt,
      d.initiatedBy,
    ]);
    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `historique_distributions_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  const exportToPDF = () => {
    alert("Export PDF simulé. En production, cette fonctionnalité utilisera une bibliothèque comme jsPDF ou react-pdf.");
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
            placeholder="Rechercher par ID, commande, bénéficiaire, référence..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as DistributionStatus | "Tous")}
        >
          <option value="Tous">Tous statuts</option>
          <option value="en_attente">En attente</option>
          <option value="en_cours">En cours</option>
          <option value="termine">Terminé</option>
          <option value="echoue">Échoué</option>
          <option value="annule">Annulé</option>
        </select>
        <select
          className="select"
          value={beneficiaryFilter}
          onChange={(e) => setBeneficiaryFilter(e.target.value)}
        >
          <option value="Tous">Tous bénéficiaires</option>
          {beneficiaries.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={methodFilter}
          onChange={(e) => setMethodFilter(e.target.value)}
        >
          <option value="Tous">Tous moyens</option>
          {methods.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setQuery("");
            setStatusFilter("Tous");
            setBeneficiaryFilter("Tous");
            setMethodFilter("Tous");
          }}
        >
          <Filter size={13} /> Réinitialiser
        </button>
        <span className="muted" style={{ fontSize: "11px", marginLeft: "auto" }}>
          {filteredDistributions.length} résultat(s)
        </span>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Historique des distributions</h3>
          <div style={{ display: "flex", gap: "8px" }}>
            <button className="btn btn-outline btn-sm" onClick={exportToCSV}>
              <Download size={13} /> CSV
            </button>
            <button className="btn btn-outline btn-sm" onClick={exportToPDF}>
              <FileText size={13} /> PDF
            </button>
          </div>
        </div>
        {filteredDistributions.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID Transaction</th>
                  <th>N° Commande</th>
                  <th>Bénéficiaire</th>
                  <th>Type</th>
                  <th>Montant</th>
                  <th>Moyen de paiement</th>
                  <th>Référence</th>
                  <th>Administrateur</th>
                  <th>Date</th>
                  <th>Statut</th>
                  <th>Justificatif</th>
                </tr>
              </thead>
              <tbody>
                {filteredDistributions.map((dist) => (
                  <tr key={dist.id}>
                    <td>
                      <strong>{dist.id}</strong>
                    </td>
                    <td>{dist.orderId}</td>
                    <td>{dist.beneficiaryName}</td>
                    <td>
                      <span className={`status ${dist.beneficiaryType === "fournisseur" ? "info" : "success"}`}>
                        {dist.beneficiaryType === "fournisseur" ? "Fournisseur" : "Vendeur"}
                      </span>
                    </td>
                    <td>{dist.amount.toLocaleString("fr-FR")} FCFA</td>
                    <td>{dist.method}</td>
                    <td>{dist.reference || "—"}</td>
                    <td>{dist.initiatedBy}</td>
                    <td>{new Date(dist.initiatedAt).toLocaleDateString("fr-FR")}</td>
                    <td>{getStatusBadge(dist.status)}</td>
                    <td>
                      {dist.proofUrl ? (
                        <button className="btn btn-outline btn-sm" title="Voir justificatif">
                          <Eye size={12} />
                        </button>
                      ) : (
                        <span className="muted" style={{ fontSize: "11px" }}>—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <FileText size={25} />
            <strong>Aucune distribution trouvée</strong>
            Modifiez vos filtres pour voir plus de résultats.
          </div>
        )}
      </div>
    </div>
  );
}
