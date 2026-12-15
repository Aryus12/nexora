"use client";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Filter,
  Eye,
  Check,
  X,
  Calendar,
  Truck,
  Package,
  MoreHorizontal,
  ArrowUpRight,
  ShoppingBag,
  Clock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { Order, OrderStatus, Role } from "@/lib/data";
import { getOrderStats, updateOrderStatus } from "@/lib/storage";
import { getOrderStatusBadge, getStatusLabel } from "./OrderStatusBadge";
import OrderDetailModal from "./OrderDetailModal";

interface CommandesProps {
  sellerId: string;
  orders: Order[];
  setState: (state: any) => void;
  state: any;
  toast: (message: string) => void;
}

export default function Commandes({
  sellerId,
  orders,
  setState,
  state,
  toast,
}: CommandesProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "Tous">("Tous");
  const [periodFilter, setPeriodFilter] = useState("Tous");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  const sellerOrders = useMemo(() => {
    return orders.filter((o) => o.sellerId === sellerId);
  }, [orders, sellerId]);

  const stats = useMemo(() => {
    return getOrderStats(sellerId);
  }, [sellerId, sellerOrders]);

  const filteredOrders = useMemo(() => {
    let filtered = sellerOrders;

    if (query) {
      filtered = filtered.filter(
        (o) =>
          o.id.toLowerCase().includes(query.toLowerCase()) ||
          o.customerName.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (statusFilter !== "Tous") {
      filtered = filtered.filter((o) => o.status === statusFilter);
    }

    if (periodFilter !== "Tous") {
      const now = new Date();
      const startDate = new Date();
      if (periodFilter === "7jours") {
        startDate.setDate(now.getDate() - 7);
      } else if (periodFilter === "30jours") {
        startDate.setDate(now.getDate() - 30);
      } else if (periodFilter === "90jours") {
        startDate.setDate(now.getDate() - 90);
      }
      filtered = filtered.filter((o) => new Date(o.createdAt) >= startDate);
    }

    return filtered.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [sellerOrders, query, statusFilter, periodFilter]);

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setDetailModalOpen(true);
  };

  const handleUpdateStatus = (
    orderId: string,
    newStatus: OrderStatus,
    notes?: string
  ) => {
    const success = updateOrderStatus(
      orderId,
      newStatus,
      state.session?.name || "Vendeur",
      state.session?.role || "vendeur",
      notes
    );
    if (success) {
      const updatedOrders = state.orders.map((o: Order) =>
        o.id === orderId
          ? {
              ...o,
              status: newStatus,
              updatedAt: new Date().toISOString(),
              events: [
                ...o.events,
                {
                  id: `EVT-${Date.now()}`,
                  status: newStatus,
                  date: new Date().toISOString(),
                  author: state.session?.name || "Vendeur",
                  authorRole: state.session?.role || "vendeur",
                  notes,
                },
              ],
            }
          : o
      );
      setState({ ...state, orders: updatedOrders });
      toast(`Commande ${getStatusLabel(newStatus)}`);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (sellerOrders.length === 0) {
    return (
      <div>
        <div className="page-heading">
          <div>
            <span className="eyebrow">Espace vendeur</span>
            <h1>Commandes</h1>
            <p>Suivez et gérez les commandes de votre boutique.</p>
          </div>
        </div>

        <div
          className="empty-state"
          style={{
            padding: "60px 40px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "#f5f7fa",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
            }}
          >
            <ShoppingBag size={32} style={{ color: "#64748b" }} />
          </div>
          <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>
            Aucune commande pour le moment
          </h3>
          <p
            className="muted"
            style={{ marginBottom: "24px", maxWidth: "400px", margin: "0 auto 24px" }}
          >
            Les commandes passées par vos clients apparaîtront ici.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => router.push("/vendeur/mes-produits")}
          >
            <ArrowUpRight size={15} />
            Gérer mes produits
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Espace vendeur</span>
          <h1>Commandes</h1>
          <p>Suivez et gérez les commandes de votre boutique.</p>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: "20px" }}>
        <div className="stat-card">
          <span>Total commandes</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="stat-card">
          <span>Nouvelles</span>
          <strong>{stats.nouvelles}</strong>
        </div>
        <div className="stat-card">
          <span>En attente</span>
          <strong>{stats.en_attente_confirmation}</strong>
        </div>
        <div className="stat-card">
          <span>Confirmées</span>
          <strong>{stats.confirmees}</strong>
        </div>
        <div className="stat-card">
          <span>En préparation</span>
          <strong>{stats.en_preparation}</strong>
        </div>
        <div className="stat-card">
          <span>Expédiées</span>
          <strong>{stats.expediees}</strong>
        </div>
        <div className="stat-card">
          <span>En livraison</span>
          <strong>{stats.en_livraison}</strong>
        </div>
        <div className="stat-card">
          <span>Livrées</span>
          <strong>{stats.livrees}</strong>
        </div>
      </div>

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
            placeholder="Rechercher par n° commande ou client..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as OrderStatus | "Tous")}
        >
          <option value="Tous">Tous statuts</option>
          <option value="nouvelle">Nouvelle</option>
          <option value="en_attente_confirmation">En attente</option>
          <option value="confirmee">Confirmée</option>
          <option value="en_preparation">En préparation</option>
          <option value="expediee">Expédiée</option>
          <option value="en_livraison">En livraison</option>
          <option value="livree">Livrée</option>
          <option value="annulee">Annulée</option>
        </select>
        <select
          className="select"
          value={periodFilter}
          onChange={(e) => setPeriodFilter(e.target.value)}
        >
          <option value="Tous">Toutes périodes</option>
          <option value="7jours">7 derniers jours</option>
          <option value="30jours">30 derniers jours</option>
          <option value="90jours">90 derniers jours</option>
        </select>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setQuery("");
            setStatusFilter("Tous");
            setPeriodFilter("Tous");
          }}
        >
          <Filter size={13} /> Réinitialiser
        </button>
        <span
          className="muted"
          style={{ fontSize: 11, marginLeft: "auto" }}
        >
          {filteredOrders.length} résultat(s)
        </span>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="empty-state">
          <Package size={25} />
          <strong>Aucun résultat</strong>
          Modifiez vos filtres pour voir plus de commandes.
        </div>
      ) : (
        <div className="panel">
          <div className="panel-head">
            <h3>Liste des commandes</h3>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>N° Commande</th>
                  <th>Produit</th>
                  <th>Client</th>
                  <th>Date</th>
                  <th>Montant</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>{order.id}</strong>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {order.items[0]?.productImage ? (
                          <img
                            src={order.items[0].productImage}
                            alt=""
                            style={{
                              width: "36px",
                              height: "36px",
                              borderRadius: "4px",
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: "36px",
                              height: "36px",
                              borderRadius: "4px",
                              background: "#f5f7fa",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "16px",
                            }}
                          >
                            📦
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: "500", fontSize: "13px" }}>
                            {order.items[0]?.productName}
                          </div>
                          <div className="muted" style={{ fontSize: "11px" }}>
                            {order.items.length > 1 && `+${order.items.length - 1} autre(s)`}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{order.customerName}</td>
                    <td className="muted" style={{ fontSize: "12px" }}>
                      {formatDate(order.createdAt)}
                    </td>
                    <td>
                      <strong>{order.totalAmount.toLocaleString("fr-FR")} FCFA</strong>
                    </td>
                    <td>{getOrderStatusBadge(order.status)}</td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => handleViewOrder(order)}
                          title="Voir détails"
                        >
                          <Eye size={12} />
                        </button>
                        {order.status === "nouvelle" && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() =>
                              handleUpdateStatus(order.id, "confirmee", "Commande confirmée")
                            }
                            title="Confirmer"
                          >
                            <Check size={12} />
                          </button>
                        )}
                        {order.status === "confirmee" && (
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() =>
                              handleUpdateStatus(
                                order.id,
                                "transmise_fournisseur",
                                "Transmise au fournisseur"
                              )
                            }
                            title="Transmettre"
                          >
                            <Truck size={12} />
                          </button>
                        )}
                        {(order.status === "nouvelle" ||
                          order.status === "en_attente_confirmation") && (
                          <button
                            className="btn btn-outline btn-sm"
                            style={{ color: "#dc2626", borderColor: "#fecaca" }}
                            onClick={() =>
                              handleUpdateStatus(order.id, "annulee", "Commande annulée")
                            }
                            title="Annuler"
                          >
                            <X size={12} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          onUpdateStatus={handleUpdateStatus}
          session={state.session}
        />
      )}
    </>
  );
}
