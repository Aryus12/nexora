"use client";
import { useMemo, useState } from "react";
import { Search, Filter, Eye, Edit3, Trash2, Plus, Download, AlertTriangle } from "lucide-react";
import { AffiliateSite, AffiliateSiteStatus } from "@/lib/data";

interface AffiliateSitesManagementProps {
  sites: AffiliateSite[];
  onViewSite: (siteId: string) => void;
  onEditSite: (siteId: string) => void;
  onManageProducts: (siteId: string) => void;
  onToggleStatus: (siteId: string) => void;
  onDeleteSite: (siteId: string) => void;
  onCreateSite: () => void;
}

export default function AffiliateSitesManagement({
  sites,
  onViewSite,
  onEditSite,
  onManageProducts,
  onToggleStatus,
  onDeleteSite,
  onCreateSite,
}: AffiliateSitesManagementProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<AffiliateSiteStatus | "Tous">("Tous");
  const [categoryFilter, setCategoryFilter] = useState("Tous");

  const categories = useMemo(() => {
    return Array.from(new Set(sites.map((s) => s.category)));
  }, [sites]);

  const filteredSites = useMemo(() => {
    let filtered = sites;

    if (query) {
      filtered = filtered.filter(
        (s) =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.slug.toLowerCase().includes(query.toLowerCase()) ||
          s.category.toLowerCase().includes(query.toLowerCase()),
      );
    }

    if (statusFilter !== "Tous") {
      filtered = filtered.filter((s) => s.status === statusFilter);
    }

    if (categoryFilter !== "Tous") {
      filtered = filtered.filter((s) => s.category === categoryFilter);
    }

    return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [sites, query, statusFilter, categoryFilter]);

  const getStatusBadge = (status: AffiliateSiteStatus) => {
    const colors: Record<AffiliateSiteStatus, string> = {
      brouillon: "warning",
      publie: "success",
      desactive: "muted",
    };
    const labels: Record<AffiliateSiteStatus, string> = {
      brouillon: "Brouillon",
      publie: "Publié",
      desactive: "Désactivé",
    };
    return <span className={`status ${colors[status]}`}>{labels[status]}</span>;
  };

  const getAccessBadge = (accessType: "gratuit" | "payant", accessFee?: number) => {
    if (accessType === "gratuit") {
      return <span className="status success">Gratuit</span>;
    }
    return <span className="status info">{accessFee?.toLocaleString("fr-FR")} FCFA</span>;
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
            placeholder="Rechercher par nom, slug, catégorie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as AffiliateSiteStatus | "Tous")}
        >
          <option value="Tous">Tous statuts</option>
          <option value="brouillon">Brouillon</option>
          <option value="publie">Publié</option>
          <option value="desactive">Désactivé</option>
        </select>
        <select
          className="select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="Tous">Toutes catégories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setQuery("");
            setStatusFilter("Tous");
            setCategoryFilter("Tous");
          }}
        >
          <Filter size={13} /> Réinitialiser
        </button>
        <button className="btn btn-primary btn-sm" onClick={onCreateSite}>
          <Plus size={13} /> Créer un site
        </button>
        <span className="muted" style={{ fontSize: "11px", marginLeft: "auto" }}>
          {filteredSites.length} résultat(s)
        </span>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Sites d'affiliation</h3>
          <button className="btn btn-outline btn-sm">
            <Download size={13} /> Exporter
          </button>
        </div>
        {filteredSites.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Nom</th>
                  <th>Catégorie</th>
                  <th>Produits</th>
                  <th>Accès</th>
                  <th>Prix</th>
                  <th>Créé le</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSites.map((site) => (
                  <tr key={site.id}>
                    <td>
                      {site.coverImage ? (
                        <img
                          src={site.coverImage}
                          alt={site.name}
                          style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "6px" }}
                        />
                      ) : (
                        <div
                          style={{
                            width: "48px",
                            height: "48px",
                            borderRadius: "6px",
                            background: "#f1f5f9",
                            display: "grid",
                            placeItems: "center",
                            fontSize: "12px",
                            color: "#94a3b8",
                          }}
                        >
                          N/A
                        </div>
                      )}
                    </td>
                    <td>
                      <strong>{site.name}</strong>
                      <br />
                      <span className="muted" style={{ fontSize: "11px" }}>/{site.slug}</span>
                    </td>
                    <td>{site.category}</td>
                    <td>
                      <strong>{site.products.length}</strong>
                      <span className="muted" style={{ fontSize: "11px" }}> / {site.maxProducts}</span>
                    </td>
                    <td>{getAccessBadge(site.accessType, site.accessFee)}</td>
                    <td>{site.accessType === "payant" ? `${site.accessFee?.toLocaleString("fr-FR")} FCFA` : "—"}</td>
                    <td>{new Date(site.createdAt).toLocaleDateString("fr-FR")}</td>
                    <td>{getStatusBadge(site.status)}</td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => onViewSite(site.id)}
                          title="Voir détails"
                        >
                          <Eye size={12} />
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => onEditSite(site.id)}
                          title="Modifier"
                        >
                          <Edit3 size={12} />
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => onManageProducts(site.id)}
                          title="Gérer les produits"
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => onToggleStatus(site.id)}
                          title={site.status === "publie" ? "Désactiver" : "Activer"}
                        >
                          {site.status === "publie" ? "🔒" : "🔓"}
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => {
                            if (confirm("Êtes-vous sûr de vouloir supprimer ce site ? Cette action affectera les affiliés et les paiements existants.")) {
                              onDeleteSite(site.id);
                            }
                          }}
                          title="Supprimer"
                        >
                          <Trash2 size={12} />
                        </button>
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
            <strong>Aucun site trouvé</strong>
            <p className="muted" style={{ fontSize: "12px" }}>
              Créez votre premier site d'affiliation pour commencer.
            </p>
            <button className="btn btn-primary btn-sm" onClick={onCreateSite}>
              <Plus size={14} /> Créer un site
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
