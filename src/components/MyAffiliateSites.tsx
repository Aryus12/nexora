"use client";
import { useState } from "react";
import { Copy, ExternalLink, TrendingUp, Eye, Link as LinkIcon } from "lucide-react";
import { AffiliateSite, AffiliateSiteProduct } from "@/lib/data";

interface MyAffiliateSitesProps {
  sites: AffiliateSite[];
  ownedSiteIds: string[];
  affiliateId: string;
  affiliateName: string;
  onViewSite: (siteId: string) => void;
  onGenerateLink: (productId: string, siteId: string, productName: string) => void;
}

export default function MyAffiliateSites({
  sites,
  ownedSiteIds,
  affiliateId,
  affiliateName,
  onViewSite,
  onGenerateLink,
}: MyAffiliateSitesProps) {
  const [selectedSite, setSelectedSite] = useState<AffiliateSite | null>(null);
  const [showProducts, setShowProducts] = useState(false);

  const ownedSites = sites.filter((s) => ownedSiteIds.includes(s.id) && s.status === "publie");

  const generateAffiliateLink = (productId: string, siteId: string, productName: string) => {
    const link = `nexora.demo/ref/${affiliateId}/${productId}`;
    navigator.clipboard?.writeText(link);
    onGenerateLink(productId, siteId, productName);
  };

  const calculatePotentialCommission = (product: AffiliateSiteProduct) => {
    if (product.commissionType === "percentage") {
      return (product.price * product.commissionValue) / 100;
    }
    return product.commissionValue;
  };

  if (selectedSite && showProducts) {
    return (
      <div>
        <div className="page-heading">
          <div>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => {
                setSelectedSite(null);
                setShowProducts(false);
              }}
              style={{ marginBottom: "12px" }}
            >
              ← Retour
            </button>
            <h1>{selectedSite.name}</h1>
            <p className="muted">{selectedSite.description}</p>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h3>Catalogue de produits</h3>
            <span className="muted" style={{ fontSize: "11px" }}>
              {selectedSite.products.length} produit(s)
            </span>
          </div>
          <div className="panel-body">
            <div style={{ display: "grid", gap: "16px" }}>
              {selectedSite.products
                .filter((p) => p.status === "actif")
                .map((product) => (
                  <div
                    key={product.id}
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "16px",
                      background: "#f8fafc",
                      borderRadius: "8px",
                      border: "1px solid #e7ebf1",
                    }}
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "6px" }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "80px",
                          height: "80px",
                          borderRadius: "6px",
                          background: "#e2e8f0",
                          display: "grid",
                          placeItems: "center",
                          fontSize: "24px",
                        }}
                      >
                        📦
                      </div>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ fontSize: "14px", marginBottom: "4px" }}>{product.name}</h4>
                      <p className="muted" style={{ fontSize: "12px", marginBottom: "8px" }}>
                        {product.description}
                      </p>
                      <div style={{ display: "flex", gap: "16px", fontSize: "12px", marginBottom: "8px" }}>
                        <strong>{product.price.toLocaleString("fr-FR")} FCFA</strong>
                        <span className="muted">
                          Commission:{" "}
                          {product.commissionType === "percentage"
                            ? `${product.commissionValue}%`
                            : `${product.commissionValue.toLocaleString("fr-FR")} FCFA`}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "8px 12px",
                          background: "#dcfce7",
                          borderRadius: "6px",
                          display: "inline-block",
                          fontSize: "11px",
                          color: "#166534",
                          marginBottom: "12px",
                        }}
                      >
                        <TrendingUp size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                        Commission potentielle: {calculatePotentialCommission(product).toLocaleString("fr-FR")} FCFA
                      </div>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => generateAffiliateLink(product.id, selectedSite.id, product.name)}
                        >
                          <LinkIcon size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                          Générer mon lien affilié
                        </button>
                        {product.externalLink && (
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() => window.open(product.externalLink, "_blank")}
                          >
                            <ExternalLink size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                            Voir le produit
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mes sites</span>
          <h1>Sites d'affiliation accessibles</h1>
          <p className="muted">
            Consultez les catalogues des sites auxquels vous avez accès et générez vos liens de promotion.
          </p>
        </div>
      </div>

      {ownedSites.length > 0 ? (
        <div
          className="grid-5"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {ownedSites.map((site) => (
            <div
              key={site.id}
              className="site-card"
              style={{ padding: "20px" }}
            >
              {site.coverImage ? (
                <div
                  style={{
                    height: "140px",
                    borderRadius: "8px",
                    overflow: "hidden",
                    marginBottom: "16px",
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
              <h3 style={{ fontSize: "16px", marginBottom: "8px" }}>{site.name}</h3>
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
                <span className="status success">Accès actif</span>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setSelectedSite(site);
                    setShowProducts(true);
                  }}
                >
                  <Eye size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                  Voir les produits
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <LinkIcon size={25} />
          <strong>Aucun site accessible</strong>
          <p className="muted" style={{ fontSize: "12px" }}>
            Découvrez les sites d'affiliation disponibles et obtenez l'accès pour commencer à promouvoir.
          </p>
        </div>
      )}
    </div>
  );
}
