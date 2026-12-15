"use client";
import { useMemo, useState } from "react";
import { Search, Filter, ArrowUpRight, Lock, Unlock } from "lucide-react";
import { AffiliateSite } from "@/lib/data";

interface AffiliateSitesCatalogProps {
  sites: AffiliateSite[];
  ownedSiteIds: string[];
  onDiscoverSite: (siteId: string) => void;
  onPurchaseAccess: (siteId: string, amount: number) => void;
}

export default function AffiliateSitesCatalog({
  sites,
  ownedSiteIds,
  onDiscoverSite,
  onPurchaseAccess,
}: AffiliateSitesCatalogProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Tous");
  const [accessFilter, setAccessFilter] = useState<"Tous" | "gratuit" | "payant">("Tous");

  const categories = useMemo(() => {
    return Array.from(new Set(sites.map((s) => s.category)));
  }, [sites]);

  const filteredSites = useMemo(() => {
    let filtered = sites.filter((s) => s.status === "publie");

    if (query) {
      filtered = filtered.filter(
        (s) =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.category.toLowerCase().includes(query.toLowerCase()) ||
          s.description.toLowerCase().includes(query.toLowerCase()),
      );
    }

    if (categoryFilter !== "Tous") {
      filtered = filtered.filter((s) => s.category === categoryFilter);
    }

    if (accessFilter !== "Tous") {
      filtered = filtered.filter((s) => s.accessType === accessFilter);
    }

    return filtered;
  }, [sites, query, categoryFilter, accessFilter]);

  const hasAccess = (siteId: string) => {
    return ownedSiteIds.includes(siteId);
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
            placeholder="Rechercher un site..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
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
        <select
          className="select"
          value={accessFilter}
          onChange={(e) => setAccessFilter(e.target.value as "Tous" | "gratuit" | "payant")}
        >
          <option value="Tous">Tous types d'accès</option>
          <option value="gratuit">Gratuit</option>
          <option value="payant">Payant</option>
        </select>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setQuery("");
            setCategoryFilter("Tous");
            setAccessFilter("Tous");
          }}
        >
          <Filter size={13} /> Réinitialiser
        </button>
        <span className="muted" style={{ fontSize: "11px", marginLeft: "auto" }}>
          {filteredSites.length} site(s)
        </span>
      </div>

      {filteredSites.length > 0 ? (
        <div
          className="grid-5"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredSites.map((site) => {
            const isOwned = hasAccess(site.id);
            return (
              <div
                key={site.id}
                className="site-card"
                style={{
                  padding: "20px",
                  cursor: "pointer",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onClick={() => isOwned && onDiscoverSite(site.id)}
              >
                {site.coverImage ? (
                  <div
                    style={{
                      height: "140px",
                      borderRadius: "8px",
                      overflow: "hidden",
                      marginBottom: "16px",
                      background: "#f1f5f9",
                    }}
                  >
                    <img
                      src={site.coverImage}
                      alt={site.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                ) : (
                  <div
                    style={{
                      height: "140px",
                      borderRadius: "8px",
                      background: "#f1f5f9",
                      marginBottom: "16px",
                      display: "grid",
                      placeItems: "center",
                      fontSize: "32px",
                      color: "#cbd5e1",
                    }}
                  >
                    🏪
                  </div>
                )}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "8px",
                  }}
                >
                  <h3 style={{ fontSize: "16px", marginBottom: "4px" }}>{site.name}</h3>
                  {isOwned ? (
                    <span className="status success" style={{ fontSize: "10px" }}>
                      <Unlock size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                      Accès
                    </span>
                  ) : (
                    <span className="status warning" style={{ fontSize: "10px" }}>
                      <Lock size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                      {site.accessType === "gratuit" ? "Gratuit" : "Payant"}
                    </span>
                  )}
                </div>
                <p
                  className="muted"
                  style={{
                    fontSize: "12px",
                    lineHeight: "1.5",
                    minHeight: "36px",
                    marginBottom: "12px",
                  }}
                >
                  {site.description}
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "11px",
                    marginBottom: "12px",
                  }}
                >
                  <span className="muted">{site.category}</span>
                  <strong>{site.products.length} produits</strong>
                </div>
                <div
                  style={{
                    borderTop: "1px solid #edf0f4",
                    paddingTop: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <strong>
                    {site.accessType === "gratuit"
                      ? "Gratuit"
                      : `${site.accessFee?.toLocaleString("fr-FR")} FCFA`}
                  </strong>
                  {isOwned ? (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDiscoverSite(site.id);
                      }}
                    >
                      Découvrir
                    </button>
                  ) : site.accessType === "gratuit" ? (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPurchaseAccess(site.id, 0);
                      }}
                    >
                      S'abonner
                    </button>
                  ) : (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (
                          confirm(
                            `Confirmer le paiement de ${site.accessFee?.toLocaleString("fr-FR")} FCFA pour accéder à ${site.name} ?`
                          )
                        ) {
                          onPurchaseAccess(site.id, site.accessFee || 0);
                        }
                      }}
                    >
                      Acheter l'accès
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <Unlock size={25} />
          <strong>Aucun site disponible</strong>
          <p className="muted" style={{ fontSize: "12px" }}>
            Modifiez vos filtres pour voir plus de sites.
          </p>
        </div>
      )}
    </div>
  );
}
