"use client";
import { useState, useMemo } from "react";
import { Plus, Search, Filter, Eye, Edit3, Trash2, Package, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Product } from "@/lib/data";
import { useApp } from "./Providers";

interface FournisseurProduitsProps {
  onAddProduct: () => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (product: Product) => void;
}

export default function FournisseurProduits({
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
}: FournisseurProduitsProps) {
  const { state } = useApp();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");
  const [statusFilter, setStatusFilter] = useState("Tous");

  const supplierProducts = useMemo(() => {
    if (!state.session) return [];
    return state.products.filter((p) => p.supplier === state.session.name);
  }, [state.products, state.session]);

  const categories = Array.from(new Set(supplierProducts.map((p) => p.category)));

  const filteredProducts = useMemo(() => {
    let filtered = supplierProducts;

    if (query) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (categoryFilter !== "Toutes") {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    if (statusFilter === "Publié") {
      filtered = filtered.filter((p) => p.stock > 0);
    } else if (statusFilter === "Indisponible") {
      filtered = filtered.filter((p) => p.stock === 0);
    }

    return filtered;
  }, [supplierProducts, query, categoryFilter, statusFilter]);

  const stats = {
    total: supplierProducts.length,
    published: supplierProducts.filter((p) => p.stock > 0).length,
    draft: supplierProducts.filter((p) => p.stock === 0).length,
    unavailable: supplierProducts.filter((p) => p.stock === 0).length,
  };

  const handleDelete = (product: Product) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${product.name}" ?`)) {
      onDeleteProduct(product);
    }
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Espace fournisseur</span>
          <h1>Mes produits</h1>
          <p>Gérez votre catalogue de produits.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddProduct}>
          <Plus size={15} />
          Ajouter un produit
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              background: "#e5edfb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Package size={16} style={{ color: "#2457b8" }} />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", marginBottom: 2 }}>Total</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#101d35" }}>
              {stats.total}
            </div>
          </div>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              background: "#dcfce7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <CheckCircle size={16} style={{ color: "#16a34a" }} />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", marginBottom: 2 }}>Publiés</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#101d35" }}>
              {stats.published}
            </div>
          </div>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              background: "#fef3c7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Clock size={16} style={{ color: "#d97706" }} />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", marginBottom: 2 }}>Brouillons</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#101d35" }}>
              {stats.draft}
            </div>
          </div>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              background: "#fee2e2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <AlertCircle size={16} style={{ color: "#dc2626" }} />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#64748b", marginBottom: 2 }}>Indisponibles</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#101d35" }}>
              {stats.unavailable}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "20px",
          marginBottom: "24px",
          border: "1px solid #e7ebf1",
        }}
      >
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <div style={{ position: "relative", flex: 1 }}>
            <Search
              size={18}
              style={{ position: "absolute", left: 12, top: 10, color: "#64748b" }}
            />
            <input
              className="input"
              style={{ paddingLeft: 40 }}
              placeholder="Rechercher un produit..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option>Toutes les catégories</option>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
          <select
            className="select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>Tous les statuts</option>
            <option>Publié</option>
            <option>Indisponible</option>
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "60px 40px",
            textAlign: "center",
            border: "1px solid #e7ebf1",
          }}
        >
          <Package size={48} style={{ color: "#64748b", marginBottom: 16 }} />
          <h3 style={{ fontSize: "18px", marginBottom: 8 }}>Aucun produit</h3>
          <p className="muted" style={{ marginBottom: 24 }}>
            {query || categoryFilter !== "Toutes" || statusFilter !== "Tous"
              ? "Aucun produit ne correspond à vos critères de recherche."
              : "Vous n'avez pas encore ajouté de produits."}
          </p>
          {(!query && categoryFilter === "Toutes" && statusFilter === "Tous") && (
            <button className="btn btn-primary" onClick={onAddProduct}>
              <Plus size={15} />
              Ajouter votre premier produit
            </button>
          )}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                background: "white",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid #e7ebf1",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
            >
              <div
                style={{
                  aspectRatio: "1",
                  background: "#f5f7fa",
                  position: "relative",
                }}
              >
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "48px",
                    }}
                  >
                    {product.emoji}
                  </div>
                )}
                <div
                  style={{
                    position: "absolute",
                    top: "8px",
                    right: "8px",
                    padding: "4px 8px",
                    borderRadius: "12px",
                    fontSize: "11px",
                    fontWeight: "600",
                    background: product.stock > 0 ? "#dcfce7" : "#fee2e2",
                    color: product.stock > 0 ? "#16a34a" : "#dc2626",
                  }}
                >
                  {product.stock > 0 ? "Publié" : "Indisponible"}
                </div>
              </div>
              <div style={{ padding: "16px" }}>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#64748b",
                    textTransform: "uppercase",
                    fontWeight: "600",
                    marginBottom: 8,
                  }}
                >
                  {product.category}
                </div>
                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#101d35",
                    marginBottom: 8,
                    lineHeight: "1.4",
                  }}
                >
                  {product.name}
                </h3>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: "#2563eb",
                    marginBottom: 12,
                  }}
                >
                  {product.cost.toLocaleString("fr-FR")} FCFA
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#64748b",
                    marginBottom: 16,
                  }}
                >
                  Stock: {product.stock} unités
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => onEditProduct(product)}
                  >
                    <Edit3 size={13} />
                    Modifier
                  </button>
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => handleDelete(product)}
                  >
                    <Trash2 size={13} />
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
