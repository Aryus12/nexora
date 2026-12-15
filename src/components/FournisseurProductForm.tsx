"use client";
import { useState, useEffect } from "react";
import { X, Plus, Trash2, Upload, Image as ImageIcon, ChevronLeft, ChevronRight, Package, Truck, Save, Eye } from "lucide-react";
import { Product } from "@/lib/data";
import { useApp } from "./Providers";

interface FournisseurProductFormProps {
  product?: Product;
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Product, isDraft: boolean) => void;
}

export default function FournisseurProductForm({
  product,
  isOpen,
  onClose,
  onSave,
}: FournisseurProductFormProps) {
  const { state, toast } = useApp();
  const [isDraft, setIsDraft] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    subcategory: "",
    shortDescription: "",
    description: "",
    brand: "",
    reference: "",
    cost: 0,
    stock: 0,
    stockAlert: 5,
    availability: "disponible",
    images: [] as string[],
    specs: {} as Record<string, string>,
    deliveryZone: "",
    deliveryTime: "",
    deliveryConditions: "",
    deliveryFee: 0,
  });

  const [newSpec, setNewSpec] = useState({ key: "", value: "" });

  useEffect(() => {
    if (isOpen) {
      if (product) {
        setFormData({
          name: product.name,
          category: product.category,
          subcategory: "",
          shortDescription: product.description?.slice(0, 100) || "",
          description: product.description || "",
          brand: "",
          reference: product.id,
          cost: product.cost,
          stock: product.stock || 0,
          stockAlert: 5,
          availability: product.stock > 0 ? "disponible" : "indisponible",
          images: product.images || [],
          specs: product.specs || {},
          deliveryZone: "",
          deliveryTime: "",
          deliveryConditions: "",
          deliveryFee: 0,
        });
      } else {
        setFormData({
          name: "",
          category: "",
          subcategory: "",
          shortDescription: "",
          description: "",
          brand: "",
          reference: "",
          cost: 0,
          stock: 0,
          stockAlert: 5,
          availability: "disponible",
          images: [],
          specs: {},
          deliveryZone: "",
          deliveryTime: "",
          deliveryConditions: "",
          deliveryFee: 0,
        });
      }
      setCurrentImageIndex(0);
      setIsDraft(false);
    }
  }, [isOpen, product]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
      setFormData({ ...formData, images: [...formData.images, ...newImages] });
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index),
    });
    if (currentImageIndex >= formData.images.length - 1) {
      setCurrentImageIndex(Math.max(0, formData.images.length - 2));
    }
  };

  const handleAddSpec = () => {
    if (newSpec.key && newSpec.value) {
      setFormData({
        ...formData,
        specs: { ...formData.specs, [newSpec.key]: newSpec.value },
      });
      setNewSpec({ key: "", value: "" });
    }
  };

  const handleRemoveSpec = (key: string) => {
    const newSpecs = { ...formData.specs };
    delete newSpecs[key];
    setFormData({ ...formData, specs: newSpecs });
  };

  const handleSubmit = (draft: boolean) => {
    if (!formData.name || !formData.category || formData.cost <= 0) {
      toast("Veuillez remplir les champs obligatoires (nom, catégorie, prix)");
      return;
    }

    const newProduct: Product = {
      id: product?.id || `PRD-${Date.now()}`,
      name: formData.name,
      category: formData.category,
      price: formData.cost * 1.3,
      cost: formData.cost,
      supplier: state.session?.name || "Fournisseur",
      shop: state.session?.name || "Fournisseur",
      emoji: "📦",
      rating: 4.5,
      stock: draft ? 0 : formData.stock,
      description: formData.description,
      images: formData.images,
      specs: formData.specs,
      deliveryOptions: formData.deliveryConditions ? [formData.deliveryConditions] : undefined,
      supplierId: state.session?.id,
      publishedDate: new Date().toLocaleDateString("fr-FR"),
    };

    onSave(newProduct, draft);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: "900px", maxHeight: "95vh" }}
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
          <h2 style={{ fontSize: "18px" }}>
            {product ? "Modifier le produit" : "Ajouter un produit"}
          </h2>
          <button
            onClick={onClose}
            style={{ border: 0, background: "none", cursor: "pointer" }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            overflowY: "auto",
            maxHeight: "calc(95vh - 120px)",
            paddingRight: "8px",
          }}
        >
          <div className="panel" style={{ marginBottom: "24px" }}>
            <div className="panel-head">
              <h3>Informations générales</h3>
            </div>
            <div className="panel-body">
              <div className="form-grid">
                <div className="field">
                  <label>Nom du produit *</label>
                  <input
                    className="input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Smartphone XYZ"
                  />
                </div>
                <div className="field">
                  <label>Catégorie *</label>
                  <select
                    className="select"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="">Sélectionner</option>
                    <option>Électronique</option>
                    <option>Mode</option>
                    <option>Maison</option>
                    <option>Beauté</option>
                    <option>Sport</option>
                    <option>Alimentation</option>
                  </select>
                </div>
                <div className="field">
                  <label>Sous-catégorie</label>
                  <input
                    className="input"
                    value={formData.subcategory}
                    onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                    placeholder="Ex: Smartphones"
                  />
                </div>
                <div className="field">
                  <label>Marque</label>
                  <input
                    className="input"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="Ex: Samsung"
                  />
                </div>
                <div className="field">
                  <label>Référence</label>
                  <input
                    className="input"
                    value={formData.reference}
                    onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                    placeholder="Ex: XYZ-123"
                  />
                </div>
                <div className="field full">
                  <label>Description courte</label>
                  <input
                    className="input"
                    value={formData.shortDescription}
                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                    placeholder="Brève description pour les listings"
                  />
                </div>
                <div className="field full">
                  <label>Description complète</label>
                  <textarea
                    className="textarea"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Description détaillée du produit..."
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="panel" style={{ marginBottom: "24px" }}>
            <div className="panel-head">
              <h3>Photographies</h3>
            </div>
            <div className="panel-body">
              <div
                style={{
                  aspectRatio: "1",
                  background: "#f5f7fa",
                  borderRadius: "8px",
                  overflow: "hidden",
                  marginBottom: "16px",
                  position: "relative",
                }}
              >
                {formData.images.length > 0 ? (
                  <img
                    src={formData.images[currentImageIndex]}
                    alt="Produit"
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
                      flexDirection: "column",
                      color: "#64748b",
                    }}
                  >
                    <ImageIcon size={48} />
                    <span style={{ marginTop: 8 }}>Aucune image</span>
                  </div>
                )}
                {formData.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev - 1 + formData.images.length) % formData.images.length)}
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
                      onClick={() => setCurrentImageIndex((prev) => (prev + 1) % formData.images.length)}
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
                      {currentImageIndex + 1} / {formData.images.length}
                    </div>
                  </>
                )}
              </div>

              <div style={{ display: "flex", gap: "8px", marginBottom: "16px", overflowX: "auto" }}>
                {formData.images.map((img, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: "relative",
                      width: "60px",
                      height: "60px",
                      borderRadius: "6px",
                      overflow: "hidden",
                      border: idx === currentImageIndex ? "2px solid #2563eb" : "2px solid transparent",
                    }}
                  >
                    <img
                      src={img}
                      alt={`Image ${idx + 1}`}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <button
                      onClick={() => handleRemoveImage(idx)}
                      style={{
                        position: "absolute",
                        top: "2px",
                        right: "2px",
                        background: "rgba(0, 0, 0, 0.5)",
                        border: "none",
                        borderRadius: "50%",
                        width: "20px",
                        height: "20px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "white",
                      }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>

              <label className="btn btn-outline" style={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}>
                <Upload size={15} />
                Ajouter des images
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleImageUpload}
                />
              </label>
            </div>
          </div>

          <div className="panel" style={{ marginBottom: "24px" }}>
            <div className="panel-head">
              <h3>Prix et stock</h3>
            </div>
            <div className="panel-body">
              <div className="form-grid">
                <div className="field">
                  <label>Prix fournisseur (FCFA) *</label>
                  <input
                    className="input"
                    type="number"
                    value={formData.cost}
                    onChange={(e) => setFormData({ ...formData, cost: parseInt(e.target.value) || 0 })}
                    placeholder="Ex: 50000"
                  />
                </div>
                <div className="field">
                  <label>Quantité disponible</label>
                  <input
                    className="input"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                    placeholder="Ex: 100"
                  />
                </div>
                <div className="field">
                  <label>Seuil d'alerte</label>
                  <input
                    className="input"
                    type="number"
                    value={formData.stockAlert}
                    onChange={(e) => setFormData({ ...formData, stockAlert: parseInt(e.target.value) || 0 })}
                    placeholder="Ex: 5"
                  />
                </div>
                <div className="field">
                  <label>Statut</label>
                  <select
                    className="select"
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  >
                    <option value="disponible">Disponible</option>
                    <option value="indisponible">Indisponible</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="panel" style={{ marginBottom: "24px" }}>
            <div className="panel-head">
              <h3>Caractéristiques</h3>
            </div>
            <div className="panel-body">
              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                <input
                  className="input"
                  placeholder="Caractéristique (ex: Couleur)"
                  value={newSpec.key}
                  onChange={(e) => setNewSpec({ ...newSpec, key: e.target.value })}
                  style={{ flex: 1 }}
                />
                <input
                  className="input"
                  placeholder="Valeur (ex: Noir)"
                  value={newSpec.value}
                  onChange={(e) => setNewSpec({ ...newSpec, value: e.target.value })}
                  style={{ flex: 1 }}
                />
                <button className="btn btn-outline" onClick={handleAddSpec}>
                  <Plus size={15} />
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                {Object.entries(formData.specs).map(([key, value]) => (
                  <div
                    key={key}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "8px 12px",
                      background: "#f5f7fa",
                      borderRadius: "6px",
                      fontSize: "13px",
                    }}
                  >
                    <span style={{ color: "#64748b" }}>{key}</span>
                    <span style={{ fontWeight: "600" }}>{value}</span>
                    <button
                      onClick={() => handleRemoveSpec(key)}
                      style={{
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        color: "#ef4444",
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="panel" style={{ marginBottom: "24px" }}>
            <div className="panel-head">
              <h3>Livraison</h3>
            </div>
            <div className="panel-body">
              <div className="form-grid">
                <div className="field">
                  <label>Zone de livraison</label>
                  <input
                    className="input"
                    value={formData.deliveryZone}
                    onChange={(e) => setFormData({ ...formData, deliveryZone: e.target.value })}
                    placeholder="Ex: Cotonou, Porto-Novo"
                  />
                </div>
                <div className="field">
                  <label>Délais estimés</label>
                  <input
                    className="input"
                    value={formData.deliveryTime}
                    onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
                    placeholder="Ex: 2-3 jours"
                  />
                </div>
                <div className="field">
                  <label>Frais de livraison (FCFA)</label>
                  <input
                    className="input"
                    type="number"
                    value={formData.deliveryFee}
                    onChange={(e) => setFormData({ ...formData, deliveryFee: parseInt(e.target.value) || 0 })}
                    placeholder="Ex: 2000"
                  />
                </div>
                <div className="field full">
                  <label>Conditions de livraison</label>
                  <textarea
                    className="textarea"
                    rows={2}
                    value={formData.deliveryConditions}
                    onChange={(e) => setFormData({ ...formData, deliveryConditions: e.target.value })}
                    placeholder="Conditions particulières..."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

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
            Annuler
          </button>
          <button
            className="btn btn-outline"
            onClick={() => handleSubmit(true)}
          >
            <Save size={15} />
            Enregistrer comme brouillon
          </button>
          <button
            className="btn btn-primary"
            onClick={() => handleSubmit(false)}
          >
            <Eye size={15} />
            Publier le produit
          </button>
        </div>
      </div>
    </div>
  );
}
