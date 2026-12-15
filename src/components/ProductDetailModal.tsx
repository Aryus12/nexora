"use client";
import { useState, useEffect } from "react";
import { Product } from "@/lib/data";
import { X, Star, ChevronLeft, ChevronRight, Package, Truck, Clock, ShoppingBag, Check, AlertCircle } from "lucide-react";
import { useApp } from "./Providers";
import { addImportedProduct, isProductImported } from "@/lib/storage";

interface ProductDetailModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onImport?: (product: Product) => void;
  isImported?: boolean;
  isPublic?: boolean;
}

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onImport,
  isImported = false,
  isPublic = false,
}: ProductDetailModalProps) {
  const { state, setState, toast } = useApp();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [addingToShop, setAddingToShop] = useState(false);
  const [customPrice, setCustomPrice] = useState(product.price);
  const [showPriceInput, setShowPriceInput] = useState(false);
  const images = product.images || [];

  const isSeller = state.session?.role === "vendeur";
  const alreadyInShop = isProductImported(product.id);
  const margin = customPrice - product.cost;
  const marginPercent = ((margin / product.cost) * 100).toFixed(1);

  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0);
      setCustomPrice(product.price);
      setShowPriceInput(false);
    }
  }, [isOpen, product]);

  const nextImage = () => {
    if (images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  const handleAddToShop = () => {
    if (customPrice < product.cost) {
      toast("Le prix de vente doit être supérieur ou égal au prix fournisseur.");
      return;
    }

    setAddingToShop(true);
    const success = addImportedProduct(
      product.id,
      product.supplierId || "",
      product.supplier,
      product.cost,
      customPrice
    );

    if (success) {
      const updatedImportedProducts = [
        ...state.importedProducts,
        {
          productId: product.id,
          supplierId: product.supplierId || "",
          supplierName: product.supplier,
          supplierCost: product.cost,
          sellerPrice: customPrice,
          sellerName: state.session?.name || "Vendeur",
          visible: true,
          importedAt: new Date().toISOString(),
          syncStatus: "synced" as const,
        },
      ];
      setState({
        ...state,
        importedProducts: updatedImportedProducts,
      });
      toast("Produit ajouté à votre boutique avec succès");
      onClose();
    } else {
      toast("Ce produit est déjà dans votre boutique");
    }
    setAddingToShop(false);
  };

  const prevImage = () => {
    if (images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: "900px", maxHeight: "90vh" }}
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
          <h2 style={{ fontSize: "18px" }}>Détails du produit</h2>
          <button
            onClick={onClose}
            style={{ border: 0, background: "none", cursor: "pointer" }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px",
            overflowY: "auto",
            maxHeight: "calc(90vh - 100px)",
          }}
        >
          <div>
            <div
              style={{
                position: "relative",
                aspectRatio: "1",
                background: "#f5f7fa",
                borderRadius: "8px",
                overflow: "hidden",
                marginBottom: "16px",
              }}
            >
              {images.length > 0 ? (
                <>
                  <img
                    src={images[currentImageIndex]}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        style={{
                          position: "absolute",
                          left: "8px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          background: "rgba(255, 255, 255, 0.9)",
                          border: "none",
                          borderRadius: "50%",
                          width: "36px",
                          height: "36px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        onClick={nextImage}
                        style={{
                          position: "absolute",
                          right: "8px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          background: "rgba(255, 255, 255, 0.9)",
                          border: "none",
                          borderRadius: "50%",
                          width: "36px",
                          height: "36px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <ChevronRight size={18} />
                      </button>
                      <div
                        style={{
                          position: "absolute",
                          bottom: "8px",
                          left: "50%",
                          transform: "translateX(-50%)",
                          background: "rgba(0, 0, 0, 0.6)",
                          color: "white",
                          padding: "4px 10px",
                          borderRadius: "12px",
                          fontSize: "12px",
                        }}
                      >
                        {currentImageIndex + 1} / {images.length}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "64px",
                  }}
                >
                  {product.emoji}
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  overflowX: "auto",
                }}
              >
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    style={{
                      width: "60px",
                      height: "60px",
                      border: idx === currentImageIndex ? "2px solid #2563eb" : "2px solid transparent",
                      borderRadius: "6px",
                      overflow: "hidden",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div
              style={{
                marginBottom: "8px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  fontSize: "12px",
                  color: "#64748b",
                  textTransform: "uppercase",
                  fontWeight: "600",
                  letterSpacing: "0.5px",
                }}
              >
                {product.category}
              </span>
              {product.rating && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "13px",
                    fontWeight: "600",
                  }}
                >
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  {product.rating}
                </div>
              )}
            </div>

            <h1
              style={{
                fontSize: "22px",
                fontWeight: "700",
                color: "#101d35",
                marginBottom: "12px",
                lineHeight: "1.3",
              }}
            >
              {product.name}
            </h1>

            <div
              style={{
                display: "flex",
                gap: "20px",
                marginBottom: "20px",
                paddingBottom: "20px",
                borderBottom: "1px solid #e7ebf1",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#64748b",
                    marginBottom: "4px",
                  }}
                >
                  Prix fournisseur
                </div>
                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: "700",
                    color: "#101d35",
                  }}
                >
                  {product.cost.toLocaleString("fr-FR")} FCFA
                </div>
              </div>
              {product.stock !== undefined && (
                <div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#64748b",
                      marginBottom: "4px",
                    }}
                  >
                    Stock disponible
                  </div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: "700",
                      color: product.stock > 10 ? "#16a34a" : "#f59e0b",
                    }}
                  >
                    {product.stock} unités
                  </div>
                </div>
              )}
            </div>

            {product.description && (
              <div style={{ marginBottom: "20px" }}>
                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    marginBottom: "8px",
                  }}
                >
                  Description
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    lineHeight: "1.6",
                    color: "#475569",
                  }}
                >
                  {product.description}
                </p>
              </div>
            )}

            {product.specs && Object.keys(product.specs).length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    marginBottom: "8px",
                  }}
                >
                  Caractéristiques
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "8px",
                  }}
                >
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div
                      key={key}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "8px 12px",
                        background: "#f5f7fa",
                        borderRadius: "6px",
                        fontSize: "12px",
                      }}
                    >
                      <span style={{ color: "#64748b" }}>{key}</span>
                      <span style={{ fontWeight: "600" }}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginBottom: "20px" }}>
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  marginBottom: "8px",
                }}
              >
                Fournisseur
              </h3>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "#e5edfb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "700",
                    fontSize: "12px",
                    color: "#2457b8",
                  }}
                >
                  {product.supplier?.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: "600", fontSize: "13px" }}>
                    {product.supplier}
                  </div>
                  {product.supplierId && (
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#64748b",
                      }}
                    >
                      {product.supplierId}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {product.deliveryOptions && product.deliveryOptions.length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    marginBottom: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <Truck size={16} />
                  Conditions de livraison
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {product.deliveryOptions.map((option, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "12px",
                        color: "#475569",
                      }}
                    >
                      <Package size={14} />
                      {option}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.publishedDate && (
              <div style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "12px",
                    color: "#64748b",
                  }}
                >
                  <Clock size={14} />
                  Publié le {product.publishedDate}
                </div>
              </div>
            )}
          </div>
        </div>

        {isSeller && !isPublic && (
          <div
            style={{
              marginTop: "20px",
              paddingTop: "20px",
              borderTop: "1px solid #e7ebf1",
            }}
          >
            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "12px",
              }}
            >
              Ajouter à ma boutique
            </h3>
            <div
              style={{
                background: "#f5f7fa",
                padding: "16px",
                borderRadius: "8px",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: "12px",
                  marginBottom: "12px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#64748b",
                      marginBottom: "4px",
                    }}
                  >
                    Prix fournisseur
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#101d35",
                    }}
                  >
                    {product.cost.toLocaleString("fr-FR")} FCFA
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#64748b",
                      marginBottom: "4px",
                    }}
                  >
                    Votre prix
                  </div>
                  <input
                    className="input"
                    type="number"
                    value={customPrice}
                    onChange={(e) => setCustomPrice(parseInt(e.target.value) || 0)}
                    style={{
                      borderColor: customPrice < product.cost ? "#ef4444" : undefined,
                    }}
                  />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#64748b",
                      marginBottom: "4px",
                    }}
                  >
                    Marge
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "700",
                      color: margin > 0 ? "#16a34a" : "#ef4444",
                    }}
                  >
                    {margin.toLocaleString("fr-FR")} FCFA
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#64748b",
                    }}
                  >
                    ({marginPercent}%)
                  </div>
                </div>
              </div>
              {customPrice < product.cost && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#ef4444",
                    fontSize: "11px",
                  }}
                >
                  <AlertCircle size={12} />
                  Le prix doit être supérieur au prix fournisseur
                </div>
              )}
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
              {alreadyInShop ? (
                <button className="btn btn-outline" disabled>
                  <Check size={15} />
                  Déjà dans ma boutique
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={handleAddToShop}
                  disabled={addingToShop || customPrice < product.cost}
                  style={{
                    opacity: addingToShop || customPrice < product.cost ? 0.5 : 1,
                    cursor: addingToShop || customPrice < product.cost ? "not-allowed" : "pointer",
                  }}
                >
                  {addingToShop ? (
                    "Ajout en cours..."
                  ) : (
                    <>
                      <ShoppingBag size={15} />
                      Ajouter à ma boutique
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}

        {onImport && !isSeller && (
          <div
            style={{
              marginTop: "20px",
              paddingTop: "20px",
              borderTop: "1px solid #e7ebf1",
              display: "flex",
              justifyContent: "flex-end",
              gap: "10px",
            }}
          >
            <button className="btn btn-outline" onClick={onClose}>
              Fermer
            </button>
            {!isImported ? (
              <button
                className="btn btn-primary"
                onClick={() => onImport(product)}
              >
                Ajouter à ma boutique
              </button>
            ) : (
              <button className="btn btn-outline" disabled>
                Déjà importé
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
