"use client";
import { useState } from "react";
import { Plus, X, Upload, Image as ImageIcon, Eye, Save, AlertTriangle } from "lucide-react";
import { AffiliateSite, AffiliateSiteProduct, CommissionType, MAX_PRODUCTS_PER_SITE } from "@/lib/data";

interface AffiliateSiteBuilderProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (site: Omit<AffiliateSite, "id" | "createdAt" | "updatedAt">) => void;
}

export default function AffiliateSiteBuilder({
  isOpen,
  onClose,
  onSave,
}: AffiliateSiteBuilderProps) {
  const [siteName, setSiteName] = useState("");
  const [siteSlug, setSiteSlug] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [accessType, setAccessType] = useState<"gratuit" | "payant">("gratuit");
  const [accessFee, setAccessFee] = useState(0);
  const [status, setStatus] = useState<"brouillon" | "publie">("publie");
  const [products, setProducts] = useState<AffiliateSiteProduct[]>([]);
  const [editingProduct, setEditingProduct] = useState<AffiliateSiteProduct | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);

  const categories = ["Mode", "Électronique", "Beauté", "Maison", "Digital", "Santé", "Sport", "Auto"];

  const resetForm = () => {
    setSiteName("");
    setSiteSlug("");
    setDescription("");
    setCategory("");
    setCoverImage("");
    setAccessType("gratuit");
    setAccessFee(0);
    setStatus("publie");
    setProducts([]);
    setEditingProduct(null);
    setShowProductForm(false);
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleSiteNameChange = (value: string) => {
    setSiteName(value);
    setSiteSlug(generateSlug(value));
  };

  const addProduct = (product: Omit<AffiliateSiteProduct, "id" | "siteId" | "createdAt" | "updatedAt">) => {
    if (products.length >= MAX_PRODUCTS_PER_SITE) {
      alert(`Maximum de ${MAX_PRODUCTS_PER_SITE} produits atteint.`);
      return;
    }

    const newProduct: AffiliateSiteProduct = {
      ...product,
      id: `APRD-${Date.now()}`,
      siteId: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? newProduct : p)));
      setEditingProduct(null);
    } else {
      setProducts([...products, newProduct]);
    }

    setShowProductForm(false);
  };

  const editProduct = (product: AffiliateSiteProduct) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const deleteProduct = (productId: string) => {
    if (confirm("Supprimer ce produit ?")) {
      setProducts(products.filter((p) => p.id !== productId));
    }
  };

  const handleSave = () => {
    if (!siteName.trim()) {
      alert("Le nom du site est obligatoire.");
      return;
    }
    if (!category) {
      alert("La catégorie est obligatoire.");
      return;
    }
    if (!description.trim()) {
      alert("La description est obligatoire.");
      return;
    }
    if (products.length === 0) {
      alert("Au moins 1 produit est obligatoire.");
      return;
    }
    if (products.length > MAX_PRODUCTS_PER_SITE) {
      alert(`Maximum de ${MAX_PRODUCTS_PER_SITE} produits autorisé.`);
      return;
    }

    const site: Omit<AffiliateSite, "id" | "createdAt" | "updatedAt"> = {
      name: siteName,
      slug: siteSlug || generateSlug(siteName),
      description,
      category,
      coverImage,
      accessType,
      accessFee: accessType === "payant" ? accessFee : 0,
      status,
      maxProducts: MAX_PRODUCTS_PER_SITE,
      createdBy: "admin",
      products: products.map((p, i) => ({ ...p, order: i })),
    };

    onSave(site);
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" style={{ maxWidth: "900px", maxHeight: "90vh", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2>Créer un site d'affiliation</h2>
          <button onClick={onClose} style={{ border: 0, background: "none" }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ display: "grid", gap: "24px" }}>
          <div className="panel">
            <div className="panel-head">
              <h3>Informations du site</h3>
            </div>
            <div className="panel-body">
              <div className="form-grid">
                <div className="field full">
                  <label>Nom du site *</label>
                  <input
                    className="input"
                    value={siteName}
                    onChange={(e) => handleSiteNameChange(e.target.value)}
                    placeholder="Ex: Nexora Fashion"
                  />
                </div>
                <div className="field">
                  <label>Slug (URL)</label>
                  <input
                    className="input"
                    value={siteSlug}
                    onChange={(e) => setSiteSlug(e.target.value)}
                    placeholder="nexora-fashion"
                  />
                </div>
                <div className="field">
                  <label>Catégorie *</label>
                  <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Sélectionner...</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field full">
                  <label>Description *</label>
                  <textarea
                    className="input"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Décrivez votre site d'affiliation..."
                    rows={3}
                  />
                </div>
                <div className="field full">
                  <label>Image de couverture</label>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <input
                      className="input"
                      value={coverImage}
                      onChange={(e) => setCoverImage(e.target.value)}
                      placeholder="URL de l'image"
                      style={{ flex: 1 }}
                    />
                    <button className="btn btn-outline" onClick={() => {}}>
                      <Upload size={14} />
                    </button>
                  </div>
                  {coverImage && (
                    <div style={{ marginTop: "10px", height: "120px", borderRadius: "8px", overflow: "hidden" }}>
                      <img src={coverImage} alt="Cover" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  )}
                </div>
                <div className="field">
                  <label>Type d'accès</label>
                  <select className="select" value={accessType} onChange={(e) => setAccessType(e.target.value as "gratuit" | "payant")}>
                    <option value="gratuit">Gratuit</option>
                    <option value="payant">Payant</option>
                  </select>
                </div>
                {accessType === "payant" && (
                  <div className="field">
                    <label>Prix d'accès (FCFA)</label>
                    <input
                      className="input"
                      type="number"
                      value={accessFee}
                      onChange={(e) => setAccessFee(Number(e.target.value))}
                      placeholder="5000"
                    />
                  </div>
                )}
                <div className="field">
                  <label>Statut de publication</label>
                  <select className="select" value={status} onChange={(e) => setStatus(e.target.value as "brouillon" | "publie")}>
                    <option value="brouillon">Brouillon</option>
                    <option value="publie">Publié</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3>Produits</h3>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="muted" style={{ fontSize: "12px" }}>
                    {products.length} / {MAX_PRODUCTS_PER_SITE} produits
                  </span>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setEditingProduct(null);
                      setShowProductForm(true);
                    }}
                    disabled={products.length >= MAX_PRODUCTS_PER_SITE}
                  >
                    <Plus size={14} /> Ajouter un produit
                  </button>
                </div>
              </div>
            </div>
            <div className="panel-body">
              {products.length === 0 ? (
                <div className="empty-state">
                  <ImageIcon size={25} />
                  <strong>Aucun produit ajouté</strong>
                  <p className="muted" style={{ fontSize: "12px" }}>
                    Ajoutez au moins 1 produit pour créer le site.
                  </p>
                </div>
              ) : (
                <div style={{ display: "grid", gap: "12px" }}>
                  {products.map((product, index) => (
                    <div
                      key={product.id}
                      style={{
                        display: "flex",
                        gap: "12px",
                        padding: "12px",
                        background: "#f8fafc",
                        borderRadius: "8px",
                        border: "1px solid #e7ebf1",
                      }}
                    >
                      {product.image && (
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "6px" }}
                        />
                      )}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <strong style={{ fontSize: "13px" }}>{product.name}</strong>
                        <p className="muted" style={{ fontSize: "11px", margin: "4px 0" }}>{product.description}</p>
                        <div style={{ display: "flex", gap: "12px", fontSize: "11px" }}>
                          <span>{product.price.toLocaleString("fr-FR")} FCFA</span>
                          <span className="muted">
                            {product.commissionType === "percentage" ? `${product.commissionValue}%` : `${product.commissionValue.toLocaleString("fr-FR")} FCFA`}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => editProduct(product)}
                          title="Modifier"
                        >
                          <Eye size={12} />
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => deleteProduct(product.id)}
                          title="Supprimer"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="modal-actions">
            <button className="btn btn-outline" onClick={() => { resetForm(); onClose(); }}>
              Annuler
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              <Save size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
              Enregistrer et publier
            </button>
          </div>
        </div>

        {showProductForm && (
          <ProductForm
            product={editingProduct}
            isOpen={showProductForm}
            onClose={() => {
              setShowProductForm(false);
              setEditingProduct(null);
            }}
            onSave={addProduct}
          />
        )}
      </div>
    </div>
  );
}

interface ProductFormProps {
  product: AffiliateSiteProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<AffiliateSiteProduct, "id" | "siteId" | "createdAt" | "updatedAt">) => void;
}

function ProductForm({ product, isOpen, onClose, onSave }: ProductFormProps) {
  const [name, setName] = useState(product?.name || "");
  const [image, setImage] = useState(product?.image || "");
  const [description, setDescription] = useState(product?.description || "");
  const [price, setPrice] = useState(product?.price || 0);
  const [externalLink, setExternalLink] = useState(product?.externalLink || "");
  const [commissionType, setCommissionType] = useState<CommissionType>(product?.commissionType || "percentage");
  const [commissionValue, setCommissionValue] = useState(product?.commissionValue || 0);
  const [status, setStatus] = useState<"actif" | "inactif">(product?.status || "actif");

  const handleSave = () => {
    if (!name.trim()) {
      alert("Le nom du produit est obligatoire.");
      return;
    }
    if (price <= 0) {
      alert("Le prix doit être supérieur à 0.");
      return;
    }
    if (commissionValue <= 0) {
      alert("La commission doit être supérieure à 0.");
      return;
    }

    onSave({
      name,
      image,
      description,
      price,
      externalLink,
      commissionType,
      commissionValue,
      status,
      order: product?.order || 0,
    });

    setName("");
    setImage("");
    setDescription("");
    setPrice(0);
    setExternalLink("");
    setCommissionType("percentage");
    setCommissionValue(0);
    setStatus("actif");
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" style={{ maxWidth: "500px" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h3>{product ? "Modifier le produit" : "Ajouter un produit"}</h3>
          <button onClick={onClose} style={{ border: 0, background: "none" }}>
            <X size={16} />
          </button>
        </div>

        <div className="form-grid">
          <div className="field full">
            <label>Nom du produit *</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom du produit" />
          </div>
          <div className="field full">
            <label>Image du produit</label>
            <div style={{ display: "flex", gap: "10px" }}>
              <input className="input" value={image} onChange={(e) => setImage(e.target.value)} placeholder="URL de l'image" style={{ flex: 1 }} />
              <button className="btn btn-outline" onClick={() => {}}>
                <Upload size={14} />
              </button>
            </div>
            {image && (
              <div style={{ marginTop: "8px", height: "80px", borderRadius: "6px", overflow: "hidden" }}>
                <img src={image} alt="Product" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            )}
          </div>
          <div className="field full">
            <label>Description</label>
            <textarea className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description du produit" rows={2} />
          </div>
          <div className="field">
            <label>Prix de vente (FCFA) *</label>
            <input className="input" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} placeholder="15000" />
          </div>
          <div className="field">
            <label>Lien affilié externe</label>
            <input className="input" value={externalLink} onChange={(e) => setExternalLink(e.target.value)} placeholder="https://..." />
          </div>
          <div className="field">
            <label>Type de commission *</label>
            <select className="select" value={commissionType} onChange={(e) => setCommissionType(e.target.value as CommissionType)}>
              <option value="percentage">Pourcentage (%)</option>
              <option value="fixed">Montant fixe (FCFA)</option>
            </select>
          </div>
          <div className="field">
            <label>{commissionType === "percentage" ? "Pourcentage de commission" : "Montant de commission (FCFA)"} *</label>
            <input
              className="input"
              type="number"
              value={commissionValue}
              onChange={(e) => setCommissionValue(Number(e.target.value))}
              placeholder={commissionType === "percentage" ? "12" : "5000"}
            />
          </div>
          <div className="field">
            <label>Statut</label>
            <select className="select" value={status} onChange={(e) => setStatus(e.target.value as "actif" | "inactif")}>
              <option value="actif">Actif</option>
              <option value="inactif">Inactif</option>
            </select>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onClose}>
            Annuler
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            {product ? "Mettre à jour" : "Ajouter"}
          </button>
        </div>
      </div>
    </div>
  );
}
