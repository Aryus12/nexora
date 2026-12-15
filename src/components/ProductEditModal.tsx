"use client";
import { useState, useEffect } from "react";
import { Product } from "@/lib/data";
import { ImportedProduct } from "@/lib/storage";
import { X, Check, AlertCircle } from "lucide-react";

interface ProductEditModalProps {
  product: Product;
  importedProduct: ImportedProduct | undefined;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (
    sellerPrice: number,
    customTitle?: string,
    customDescription?: string,
    visible?: boolean
  ) => void;
}

export default function ProductEditModal({
  product,
  importedProduct,
  isOpen,
  onClose,
  onConfirm,
}: ProductEditModalProps) {
  const [sellerPrice, setSellerPrice] = useState(
    importedProduct?.sellerPrice || product.price
  );
  const [customTitle, setCustomTitle] = useState(
    importedProduct?.customTitle || ""
  );
  const [customDescription, setCustomDescription] = useState(
    importedProduct?.customDescription || ""
  );
  const [visible, setVisible] = useState(
    importedProduct?.visible !== undefined ? importedProduct.visible : true
  );
  const [error, setError] = useState("");

  const supplierCost = importedProduct?.supplierCost || product.cost;

  useEffect(() => {
    if (isOpen && importedProduct) {
      setSellerPrice(importedProduct.sellerPrice);
      setCustomTitle(importedProduct.customTitle || "");
      setCustomDescription(importedProduct.customDescription || "");
      setVisible(importedProduct.visible);
      setError("");
    }
  }, [isOpen, importedProduct]);

  const margin = sellerPrice - supplierCost;
  const marginPercent = ((margin / supplierCost) * 100).toFixed(1);

  const handleConfirm = () => {
    if (sellerPrice < supplierCost) {
      setError("Le prix de vente doit être supérieur ou égal au prix fournisseur.");
      return;
    }
    onConfirm(
      sellerPrice,
      customTitle || undefined,
      customDescription || undefined,
      visible
    );
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: "550px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ fontSize: "18px" }}>Modifier le produit</h2>
          <button
            onClick={onClose}
            style={{ border: 0, background: "none", cursor: "pointer" }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            background: "#f5f7fa",
            padding: "16px",
            borderRadius: "8px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
            }}
          >
            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.name}
                style={{
                  width: "60px",
                  height: "60px",
                  objectFit: "cover",
                  borderRadius: "6px",
                }}
              />
            ) : (
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "6px",
                  background: "#e5edfb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                }}
              >
                {product.emoji}
              </div>
            )}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: "12px",
                  color: "#64748b",
                  marginBottom: "2px",
                }}
              >
                {product.category}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  marginBottom: "4px",
                }}
              >
                {product.name}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#64748b",
                }}
              >
                {importedProduct?.supplierName}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <h3
            style={{
              fontSize: "13px",
              fontWeight: "600",
              marginBottom: "12px",
              color: "#64748b",
            }}
          >
            Informations fournisseur (non modifiables)
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}
          >
            <div>
              <label
                style={{
                  fontSize: "11px",
                  color: "#64748b",
                  marginBottom: "4px",
                  display: "block",
                }}
              >
                Prix fournisseur
              </label>
              <div
                style={{
                  padding: "10px 12px",
                  background: "#f5f7fa",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#101d35",
                }}
              >
                {supplierCost.toLocaleString("fr-FR")} FCFA
              </div>
            </div>
            <div>
              <label
                style={{
                  fontSize: "11px",
                  color: "#64748b",
                  marginBottom: "4px",
                  display: "block",
                }}
              >
                Fournisseur
              </label>
              <div
                style={{
                  padding: "10px 12px",
                  background: "#f5f7fa",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#101d35",
                }}
              >
                {importedProduct?.supplierName}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <h3
            style={{
              fontSize: "13px",
              fontWeight: "600",
              marginBottom: "12px",
              color: "#101d35",
            }}
          >
            Configuration de vente
          </h3>

          <div className="field" style={{ marginBottom: "12px" }}>
            <label>Prix de vente (FCFA)</label>
            <input
              className="input"
              type="number"
              value={sellerPrice}
              onChange={(e) => {
                const value = parseInt(e.target.value) || 0;
                setSellerPrice(value);
                if (value < supplierCost) {
                  setError("Le prix de vente doit être supérieur ou égal au prix fournisseur.");
                } else {
                  setError("");
                }
              }}
              style={{
                borderColor: error ? "#ef4444" : undefined,
              }}
            />
            {error && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "#ef4444",
                  fontSize: "11px",
                  marginTop: "4px",
                }}
              >
                <AlertCircle size={12} />
                {error}
              </div>
            )}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginBottom: "12px",
            }}
          >
            <div>
              <label
                style={{
                  fontSize: "11px",
                  color: "#64748b",
                  marginBottom: "4px",
                  display: "block",
                }}
              >
                Marge potentielle
              </label>
              <div
                style={{
                  padding: "10px 12px",
                  background: margin > 0 ? "#dcfce7" : "#fee2e2",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "700",
                  color: margin > 0 ? "#16a34a" : "#dc2626",
                }}
              >
                {margin.toLocaleString("fr-FR")} FCFA
              </div>
            </div>
            <div>
              <label
                style={{
                  fontSize: "11px",
                  color: "#64748b",
                  marginBottom: "4px",
                  display: "block",
                }}
              >
                Marge
              </label>
              <div
                style={{
                  padding: "10px 12px",
                  background: margin > 0 ? "#dcfce7" : "#fee2e2",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "700",
                  color: margin > 0 ? "#16a34a" : "#dc2626",
                }}
              >
                {marginPercent}%
              </div>
            </div>
          </div>

          <div className="field" style={{ marginBottom: "12px" }}>
            <label>Titre commercial (optionnel)</label>
            <input
              className="input"
              placeholder="Laisser vide pour utiliser le titre original"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
            />
            <div
              style={{
                fontSize: "10px",
                color: "#64748b",
                marginTop: "4px",
              }}
            >
              Titre original: {product.name}
            </div>
          </div>

          <div className="field" style={{ marginBottom: "12px" }}>
            <label>Description commerciale (optionnel)</label>
            <textarea
              className="textarea"
              rows={3}
              placeholder="Laisser vide pour utiliser la description originale"
              value={customDescription}
              onChange={(e) => setCustomDescription(e.target.value)}
            />
            {product.description && (
              <div
                style={{
                  fontSize: "10px",
                  color: "#64748b",
                  marginTop: "4px",
                }}
              >
                Description originale: {product.description.slice(0, 100)}...
              </div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 12px",
              background: "#f5f7fa",
              borderRadius: "6px",
            }}
          >
            <input
              type="checkbox"
              id="visible"
              checked={visible}
              onChange={(e) => setVisible(e.target.checked)}
              style={{ width: "16px", height: "16px" }}
            />
            <label
              htmlFor="visible"
              style={{
                fontSize: "13px",
                cursor: "pointer",
                flex: 1,
              }}
            >
              Rendre le produit visible dans ma boutique
            </label>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
          }}
        >
          <button className="btn btn-outline" onClick={onClose}>
            Annuler
          </button>
          <button
            className="btn btn-primary"
            onClick={handleConfirm}
            disabled={!!error}
            style={{
              opacity: error ? 0.5 : 1,
              cursor: error ? "not-allowed" : "pointer",
            }}
          >
            <Check size={15} />
            Enregistrer les modifications
          </button>
        </div>
      </div>
    </div>
  );
}
