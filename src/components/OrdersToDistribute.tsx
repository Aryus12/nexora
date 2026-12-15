"use client";
import { useMemo, useState } from "react";
import { Search, Filter, Eye, ArrowUpDown, Download } from "lucide-react";
import { EscrowAccount, EscrowStatus } from "@/lib/data";

interface OrdersToDistributeProps {
  escrowAccounts: EscrowAccount[];
  onViewDistribution: (orderId: string) => void;
}

export default function OrdersToDistribute({
  escrowAccounts,
  onViewDistribution,
}: OrdersToDistributeProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<EscrowStatus | "Tous">("Tous" as EscrowStatus | "Tous");
  const [sellerFilter, setSellerFilter] = useState("Tous");
  const [supplierFilter, setSupplierFilter] = useState("Tous");
  const [sortBy, setSortBy] = useState<"date" | "amount-asc" | "amount-desc">("date");

  const sellers = useMemo(() => {
    return Array.from(new Set(escrowAccounts.map((e) => e.sellerName)));
  }, [escrowAccounts]);

  const suppliers = useMemo(() => {
    return Array.from(new Set(escrowAccounts.map((e) => e.supplierName)));
  }, [escrowAccounts]);

  const filteredOrders = useMemo(() => {
    let filtered = escrowAccounts;

    if (query) {
      filtered = filtered.filter(
        (e) =>
          e.orderId.toLowerCase().includes(query.toLowerCase()) ||
          e.customerName.toLowerCase().includes(query.toLowerCase()) ||
          e.sellerName.toLowerCase().includes(query.toLowerCase()) ||
          e.supplierName.toLowerCase().includes(query.toLowerCase()),
      );
    }

    if (statusFilter !== "Tous") {
      filtered = filtered.filter((e) => e.status === statusFilter);
    }

    if (sellerFilter !== "Tous") {
      filtered = filtered.filter((e) => e.sellerName === sellerFilter);
    }

    if (supplierFilter !== "Tous") {
      filtered = filtered.filter((e) => e.supplierName === supplierFilter);
    }

    if (sortBy === "amount-asc") {
      filtered = [...filtered].sort((a, b) => a.totalAmount - b.totalAmount);
    } else if (sortBy === "amount-desc") {
      filtered = [...filtered].sort((a, b) => b.totalAmount - a.totalAmount);
    } else {
      filtered = [...filtered].sort((a, b) => new Date(b.blockedDate).getTime() - new Date(a.blockedDate).getTime());
    }

    return filtered;
  }, [escrowAccounts, query, statusFilter, sellerFilter, supplierFilter, sortBy]);

  const getStatusBadge = (status: EscrowStatus) => {
    const colors: Record<EscrowStatus, string> = {
      fonds_bloques: "warning",
      eligible_distribution: "success",
      en_cours_distribution: "info",
      partiellement_distribue: "info",
      totalement_distribue: "success",
      en_litige: "error",
      rembourse_en_cours: "warning",
      rembourse: "muted",
    };
    const labels: Record<EscrowStatus, string> = {
      fonds_bloques: "Fonds bloqués",
      eligible_distribution: "Éligible",
      en_cours_distribution: "En cours",
      partiellement_distribue: "Partiel",
      totalement_distribue: "Distribué",
      en_litige: "Litige",
      rembourse_en_cours: "Remboursement",
      rembourse: "Remboursé",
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
            placeholder="Rechercher par numéro de commande, client, vendeur, fournisseur..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as EscrowStatus | "Tous")}
        >
          <option value="Tous">Tous statuts</option>
          <option value="fonds_bloques">Fonds bloqués</option>
          <option value="eligible_distribution">Éligible à distribution</option>
          <option value="en_cours_distribution">En cours de distribution</option>
          <option value="partiellement_distribue">Partiellement distribué</option>
          <option value="totalement_distribue">Totalement distribué</option>
          <option value="en_litige">En litige</option>
        </select>
        <select
          className="select"
          value={sellerFilter}
          onChange={(e) => setSellerFilter(e.target.value)}
        >
          <option value="Tous">Tous vendeurs</option>
          {sellers.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={supplierFilter}
          onChange={(e) => setSupplierFilter(e.target.value)}
        >
          <option value="Tous">Tous fournisseurs</option>
          {suppliers.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
        >
          <option value="date">Date de blocage</option>
          <option value="amount-asc">Montant croissant</option>
          <option value="amount-desc">Montant décroissant</option>
        </select>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setQuery("");
            setStatusFilter("Tous");
            setSellerFilter("Tous");
            setSupplierFilter("Tous");
            setSortBy("date");
          }}
        >
          <Filter size={13} /> Réinitialiser
        </button>
        <span className="muted" style={{ fontSize: "11px", marginLeft: "auto" }}>
          {filteredOrders.length} résultat(s)
        </span>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Commandes à distribuer</h3>
          <button className="btn btn-outline btn-sm">
            <Download size={13} /> Exporter
          </button>
        </div>
        {filteredOrders.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>N° Commande</th>
                  <th>Date commande</th>
                  <th>Client</th>
                  <th>Vendeur</th>
                  <th>Fournisseur</th>
                  <th>Montant payé</th>
                  <th>Dû fournisseur</th>
                  <th>Dû vendeur</th>
                  <th>Commission</th>
                  <th>Statut livraison</th>
                  <th>Statut financier</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.orderId}>
                    <td>
                      <strong>{order.orderId}</strong>
                    </td>
                    <td>{new Date(order.blockedDate).toLocaleDateString("fr-FR")}</td>
                    <td>{order.customerName}</td>
                    <td>{order.sellerName}</td>
                    <td>{order.supplierName}</td>
                    <td>{order.totalAmount.toLocaleString("fr-FR")} FCFA</td>
                    <td>{order.supplierAmount.toLocaleString("fr-FR")} FCFA</td>
                    <td>{order.sellerAmount.toLocaleString("fr-FR")} FCFA</td>
                    <td>{order.nexoraCommission.toLocaleString("fr-FR")} FCFA</td>
                    <td>
                      <span className="status success">Livrée</span>
                    </td>
                    <td>{getStatusBadge(order.status)}</td>
                    <td>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => onViewDistribution(order.orderId)}
                        title="Voir détails distribution"
                      >
                        <Eye size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <Search size={25} />
            <strong>Aucune commande trouvée</strong>
            Modifiez vos filtres pour voir plus de résultats.
          </div>
        )}
      </div>
    </div>
  );
}
