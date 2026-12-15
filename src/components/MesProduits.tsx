"use client";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Filter,
  Edit3,
  Eye,
  Trash2,
  Plus,
  Package,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Product } from "@/lib/data";
import { ImportedProduct } from "@/lib/storage";
import ProductDetailModal from "./ProductDetailModal";
import ProductEditModal from "./ProductEditModal";

interface MesProduitsProps {
  products: Product[];
  importedProducts: ImportedProduct[];
  setState: (state: any) => void;
  state: any;
  toast: (message: string) => void;
}

export default function MesProduits({
  products,
  importedProducts,
  setState,
  state,
  toast,
}: MesProduitsProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const categories = Array.from(
    new Set(
      importedProducts
        .map((ip) => {
          const product = products.find((p) => p.id === ip.productId);
          return product?.category;
        })
        .filter(Boolean)
    )
  );

  const filteredProducts = useMemo(() => {
    const importedProductIds = importedProducts.map((ip) => ip.productId);
    let filtered = products.filter((p) =>
      importedProductIds.includes(p.id)
    );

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

    if (statusFilter !== "Tous") {
      filtered = filtered.filter((p) => {
        const imported = importedProducts.find((ip) => ip.productId === p.id);
        if (statusFilter === "Visible") return imported?.visible;
        if (statusFilter === "Masqué") return !imported?.visible;
        return true;
      });
    }

    return filtered;
  }, [products, importedProducts, query, categoryFilter, statusFilter]);

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setDetailModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setEditModalOpen(true);
  };

  const handleRemoveProduct = (productId: string) => {
    if (!confirm("Êtes-vous sûr de vouloir retirer ce produit de votre boutique ?")) {
      return;
    }

    const updatedImportedProducts = importedProducts.filter(
      (ip) => ip.productId !== productId
    );
    const updatedProducts = state.products.filter((p: Product) => p.id !== productId);

    setState({
      ...state,
      importedProducts: updatedImportedProducts,
      products: updatedProducts,
    });
    toast("Produit retiré de votre boutique");
  };

  const handleToggleVisibility = (productId: string) => {
    const updatedImportedProducts = importedProducts.map((ip) =>
      ip.productId === productId ? { ...ip, visible: !ip.visible } : ip
    );

    setState({
      ...state,
      importedProducts: updatedImportedProducts,
    });
    toast("Visibilité du produit mise à jour");
  };

  const getProductData = (product: Product) => {
    const imported = importedProducts.find((ip) => ip.productId === product.id);
    return {
      product,
      imported,
      margin: imported ? product.price - imported.supplierCost : 0,
      marginPercent: imported
        ? ((product.price - imported.supplierCost) / imported.supplierCost) * 100
        : 0,
    };
  };

  const totalProducts = importedProducts.length;
  const visibleProducts = importedProducts.filter((ip) => ip.visible).length;
  const totalMargin = importedProducts.reduce(
    (sum, ip) => {
      const product = products.find((p) => p.id === ip.productId);
      if (product) {
        return sum + (product.price - ip.supplierCost);
      }
      return sum;
    },
    0
  );

  if (totalProducts === 0) {
    return (
      <div>
        <div className="page-heading">
          <div>
            <span className="eyebrow">Espace vendeur</span>
            <h1>Mes produits</h1>
            <p>Gérez les produits importés dans votre boutique.</p>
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
            <Package size={32} style={{ color: "#64748b" }} />
          </div>
          <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>
            Vous n'avez pas encore de produits dans votre boutique
          </h3>
          <p
            className="muted"
            style={{ marginBottom: "24px", maxWidth: "400px", margin: "0 auto 24px" }}
          >
            Importez des produits depuis le catalogue fournisseurs pour commencer à
            vendre.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => router.push("/vendeur/catalogue-fournisseurs")}
          >
            <Plus size={15} />
            Découvrir les produits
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
          <h1>Mes produits</h1>
          <p>Gérez les produits importés dans votre boutique.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => router.push("/vendeur/catalogue-fournisseurs")}
        >
          <Plus size={15} />
          Importer des produits
        </button>
      </div>

      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "16px" }}>
        <div
          className="stat-card"
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
          }}
        >
          <span style={{ fontSize: "10px", color: "#64748b", marginBottom: 4, display: "block" }}>Produits importés</span>
          <strong style={{ fontSize: "18px", fontWeight: "700", color: "#101d35", display: "block" }}>{totalProducts}</strong>
        </div>
        <div
          className="stat-card"
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
          }}
        >
          <span style={{ fontSize: "10px", color: "#64748b", marginBottom: 4, display: "block" }}>Produits visibles</span>
          <strong style={{ fontSize: "18px", fontWeight: "700", color: "#101d35", display: "block" }}>{visibleProducts}</strong>
        </div>
        <div
          className="stat-card"
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
          }}
        >
          <span style={{ fontSize: "10px", color: "#64748b", marginBottom: 4, display: "block" }}>Marge totale estimée</span>
          <strong style={{ fontSize: "14px", fontWeight: "700", color: "#101d35", display: "block" }}>{totalMargin.toLocaleString("fr-FR")} FCFA</strong>
        </div>
        <div
          className="stat-card"
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid #e7ebf1",
          }}
        >
          <span style={{ fontSize: "10px", color: "#64748b", marginBottom: 4, display: "block" }}>Moyenne par produit</span>
          <strong style={{ fontSize: "14px", fontWeight: "700", color: "#101d35", display: "block" }}>
            {totalProducts > 0
              ? Math.round(totalMargin / totalProducts).toLocaleString("fr-FR")
              : 0}{" "}
            FCFA
          </strong>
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
          <option value="Toutes">Toutes catégories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="Tous">Tous statuts</option>
          <option value="Visible">Visible</option>
          <option value="Masqué">Masqué</option>
        </select>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setQuery("");
            setCategoryFilter("Toutes");
            setStatusFilter("Tous");
          }}
        >
          <Filter size={13} /> Réinitialiser
        </button>
        <span
          className="muted"
          style={{ fontSize: 11, marginLeft: "auto" }}
        >
          {filteredProducts.length} résultat(s)
        </span>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <Package size={25} />
          <strong>Aucun résultat</strong>
          Modifiez vos filtres pour voir plus de produits.
        </div>
      ) : (
        <div
          className="products-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredProducts.map((product) => {
            const { product: p, imported, margin, marginPercent } =
              getProductData(product);
            return (
              <div
                key={p.id}
                className="product-card"
                style={{
                  border: "1px solid #e7ebf1",
                  borderRadius: "10px",
                  padding: "16px",
                  background: "white",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    aspectRatio: "1",
                    background: "#f5f7fa",
                    borderRadius: "8px",
                    overflow: "hidden",
                    marginBottom: "12px",
                    position: "relative",
                  }}
                >
                  {p.images && p.images.length > 0 ? (
                    <img
                      src={p.images[0]}
                      alt={p.name}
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
                      {p.emoji}
                    </div>
                  )}
                  {!imported?.visible && (
                    <div
                      style={{
                        position: "absolute",
                        top: "8px",
                        left: "8px",
                        background: "rgba(0, 0, 0, 0.6)",
                        color: "white",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "10px",
                        fontWeight: "600",
                      }}
                    >
                      Masqué
                    </div>
                  )}
                  {p.stock !== undefined && p.stock < 10 && (
                    <div
                      style={{
                        position: "absolute",
                        top: "8px",
                        right: "8px",
                        background: "#f59e0b",
                        color: "white",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "10px",
                        fontWeight: "600",
                      }}
                    >
                      Stock faible
                    </div>
                  )}
                </div>

                <div style={{ marginBottom: "6px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#64748b",
                      textTransform: "uppercase",
                      fontWeight: "600",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {p.category}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#101d35",
                    marginBottom: "8px",
                    lineHeight: "1.4",
                  }}
                >
                  {imported?.customTitle || p.name}
                </h3>

                <div
                  style={{
                    fontSize: "11px",
                    color: "#64748b",
                    marginBottom: "8px",
                  }}
                >
                  {imported?.supplierName}
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "8px",
                    marginBottom: "12px",
                    padding: "10px",
                    background: "#f5f7fa",
                    borderRadius: "6px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "10px",
                        color: "#64748b",
                        marginBottom: "2px",
                      }}
                    >
                      Prix fournisseur
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: "600",
                        color: "#101d35",
                      }}
                    >
                      {imported?.supplierCost.toLocaleString("fr-FR")} FCFA
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "10px",
                        color: "#64748b",
                        marginBottom: "2px",
                      }}
                    >
                      Prix de vente
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: "700",
                        color: "#2563eb",
                      }}
                    >
                      {p.price.toLocaleString("fr-FR")} FCFA
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                    padding: "8px 10px",
                    background: margin > 0 ? "#dcfce7" : "#fee2e2",
                    borderRadius: "6px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: margin > 0 ? "#16a34a" : "#dc2626",
                    }}
                  >
                    Marge
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      color: margin > 0 ? "#16a34a" : "#dc2626",
                    }}
                  >
                    {margin.toLocaleString("fr-FR")} FCFA
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                    fontSize: "11px",
                  }}
                >
                  <span style={{ color: "#64748b" }}>
                    Stock: {p.stock} unités
                  </span>
                  <span
                    className={`status ${
                      p.stock > 10 ? "success" : "warning"
                    }`}
                  >
                    {p.stock > 10 ? "Disponible" : "Stock limité"}
                  </span>
                </div>

                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => handleViewProduct(p)}
                  >
                    <Eye size={13} />
                    Voir
                  </button>
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => handleEditProduct(p)}
                  >
                    <Edit3 size={13} />
                    Modifier
                  </button>
                </div>

                <div
                  style={{
                    marginTop: "12px",
                    paddingTop: "12px",
                    borderTop: "1px solid #e7ebf1",
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <button
                    className="btn btn-outline btn-sm"
                    style={{
                      flex: 1,
                      fontSize: "11px",
                      padding: "6px 10px",
                    }}
                    onClick={() => handleToggleVisibility(p.id)}
                  >
                    {imported?.visible ? (
                      <>
                        <CheckCircle2 size={12} />
                        Masquer
                      </>
                    ) : (
                      <>
                        <AlertCircle size={12} />
                        Publier
                      </>
                    )}
                  </button>
                  <button
                    className="btn btn-outline btn-sm"
                    style={{
                      flex: 1,
                      fontSize: "11px",
                      padding: "6px 10px",
                      color: "#dc2626",
                      borderColor: "#fecaca",
                    }}
                    onClick={() => handleRemoveProduct(p.id)}
                  >
                    <Trash2 size={12} />
                    Retirer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedProduct && (
        <>
          <ProductDetailModal
            product={selectedProduct}
            isOpen={detailModalOpen}
            onClose={() => setDetailModalOpen(false)}
            isImported={true}
          />
          <ProductEditModal
            product={selectedProduct}
            importedProduct={importedProducts.find(
              (ip) => ip.productId === selectedProduct.id
            )}
            isOpen={editModalOpen}
            onClose={() => setEditModalOpen(false)}
            onConfirm={(sellerPrice, customTitle, customDescription, visible) => {
              const updatedImportedProducts = importedProducts.map((ip) =>
                ip.productId === selectedProduct.id
                  ? {
                      ...ip,
                      sellerPrice,
                      customTitle,
                      customDescription,
                      visible,
                    }
                  : ip
              );
              const updatedProducts = state.products.map((p: Product) =>
                p.id === selectedProduct.id ? { ...p, price: sellerPrice } : p
              );

              setState({
                ...state,
                importedProducts: updatedImportedProducts,
                products: updatedProducts,
              });
              toast("Produit mis à jour avec succès");
              setEditModalOpen(false);
            }}
          />
        </>
      )}
    </>
  );
}
