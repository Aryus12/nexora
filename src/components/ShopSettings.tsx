"use client";
import { useState, useEffect } from "react";
import { Camera, Save, Eye, X, Check, Share2, Copy, ExternalLink } from "lucide-react";
import { Shop } from "@/lib/data";
import { getShopBySeller, updateShop } from "@/lib/storage";

interface ShopSettingsProps {
  sellerId: string;
  setState: (state: any) => void;
  state: any;
  toast: (message: string) => void;
}

export default function ShopSettings({
  sellerId,
  setState,
  state,
  toast,
}: ShopSettingsProps) {
  const [shop, setShop] = useState<Shop | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    contactEmail: "",
    contactPhone: "",
    address: "",
    city: "",
    facebook: "",
    instagram: "",
    twitter: "",
  });

  useEffect(() => {
    const sellerShop = getShopBySeller(sellerId);
    setShop(sellerShop || null);
    if (sellerShop) {
      setFormData({
        name: sellerShop.name,
        description: sellerShop.description,
        contactEmail: sellerShop.contactEmail || "",
        contactPhone: sellerShop.contactPhone || "",
        address: sellerShop.address || "",
        city: sellerShop.city || "",
        facebook: sellerShop.socialLinks?.facebook || "",
        instagram: sellerShop.socialLinks?.instagram || "",
        twitter: sellerShop.socialLinks?.twitter || "",
      });
    }
    setLoading(false);
  }, [sellerId]);

  const handleCopyLink = () => {
    if (!shop) return;
    const link = `${window.location.origin}/boutiques/${shop.slug}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast("Lien copié dans le presse-papier");
  };

  const handleSave = () => {
    if (!shop) {
      toast("Aucune boutique trouvée pour ce vendeur.");
      return;
    }

    const updates: Partial<Shop> = {
      name: formData.name,
      description: formData.description,
      contactEmail: formData.contactEmail || undefined,
      contactPhone: formData.contactPhone || undefined,
      address: formData.address || undefined,
      city: formData.city || undefined,
      socialLinks: {
        facebook: formData.facebook || undefined,
        instagram: formData.instagram || undefined,
        twitter: formData.twitter || undefined,
      },
    };

    const success = updateShop(shop.id, updates);
    if (success) {
      const updatedShops = state.shops.map((s: Shop) =>
        s.id === shop.id ? { ...s, ...updates, updatedAt: new Date().toISOString() } : s
      );
      setState({ ...state, shops: updatedShops });
      toast("Boutique mise à jour avec succès");
      setShop({ ...shop, ...updates });
    } else {
      toast("Erreur lors de la mise à jour de la boutique");
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <div className="muted">Chargement...</div>
      </div>
    );
  }

  if (!shop) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h3>Aucune boutique configurée</h3>
        <p className="muted" style={{ marginBottom: 24 }}>
          Créez votre boutique pour commencer à vendre.
        </p>
        <button
          className="btn btn-primary"
          onClick={() => {
            const newShop: Shop = {
              id: `SHOP-${Date.now()}`,
              sellerId,
              name: formData.name || "Ma Boutique",
              slug: formData.name?.toLowerCase().replace(/\s+/g, "-") || "ma-boutique",
              description: formData.description || "",
              contactEmail: formData.contactEmail,
              contactPhone: formData.contactPhone,
              address: formData.address,
              city: formData.city,
              socialLinks: {
                facebook: formData.facebook || undefined,
                instagram: formData.instagram || undefined,
                twitter: formData.twitter || undefined,
              },
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              active: true,
            };
            setState({ ...state, shops: [...state.shops, newShop] });
            setShop(newShop);
            toast("Boutique créée avec succès");
          }}
        >
          Créer ma boutique
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Espace vendeur</span>
          <h1>Paramètres de ma boutique</h1>
          <p>Personnalisez l'apparence et les informations de votre boutique.</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            className="btn btn-outline"
            onClick={handleCopyLink}
          >
            {copied ? (
              <>
                <Check size={15} />
                Copié
              </>
            ) : (
              <>
                <Copy size={15} />
                Copier le lien
              </>
            )}
          </button>
          <button
            className="btn btn-outline"
            onClick={() => {
              if (shop) {
                window.open(`/boutiques/${shop.slug}`, "_blank");
              }
            }}
          >
            <ExternalLink size={15} />
            Voir la boutique
          </button>
          <button
            className="btn btn-outline"
            onClick={() => setPreviewMode(!previewMode)}
          >
            <Eye size={15} />
            {previewMode ? "Mode édition" : "Prévisualiser"}
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            <Save size={15} />
            Enregistrer
          </button>
        </div>
      </div>

      {previewMode ? (
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "24px",
            border: "1px solid #e7ebf1",
          }}
        >
          <div style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #e7ebf1" }}>
            <h3 style={{ fontSize: "14px", fontWeight: "600" }}>Aperçu de votre boutique</h3>
          </div>
          <div
            style={{
              background: "#f5f7fa",
              borderRadius: "8px",
              padding: "24px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: shop.theme?.primaryColor || "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "32px",
                fontWeight: "700",
                margin: "0 auto 16px",
              }}
            >
              {formData.name.charAt(0)}
            </div>
            <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: 8 }}>
              {formData.name}
            </h2>
            <p className="muted" style={{ maxWidth: 500, margin: "0 auto 24px" }}>
              {formData.description}
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: 24, fontSize: "13px" }}>
              {formData.contactPhone && (
                <span>{formData.contactPhone}</span>
              )}
              {formData.contactEmail && (
                <span>{formData.contactEmail}</span>
              )}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="panel">
            <div className="panel-head">
              <h3>Informations générales</h3>
            </div>
            <div className="panel-body">
              <div className="field" style={{ marginBottom: 16 }}>
                <label>Nom de la boutique</label>
                <input
                  className="input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Nexora Store"
                />
              </div>
              <div className="field" style={{ marginBottom: 16 }}>
                <label>Description</label>
                <textarea
                  className="textarea"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Décrivez votre boutique en quelques phrases..."
                />
              </div>
            </div>
          </div>

          <div className="panel" style={{ marginTop: 24 }}>
            <div className="panel-head">
              <h3>Coordonnées</h3>
            </div>
            <div className="panel-body">
              <div className="field" style={{ marginBottom: 16 }}>
                <label>Email de contact</label>
                <input
                  className="input"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                  placeholder="contact@boutique.com"
                />
              </div>
              <div className="field" style={{ marginBottom: 16 }}>
                <label>Téléphone</label>
                <input
                  className="input"
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  placeholder="+229 01 00 00 00"
                />
              </div>
              <div className="field" style={{ marginBottom: 16 }}>
                <label>Adresse</label>
                <input
                  className="input"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Zone commerciale, Cotonou"
                />
              </div>
              <div className="field">
                <label>Ville</label>
                <input
                  className="input"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Cotonou"
                />
              </div>
            </div>
          </div>

          <div className="panel" style={{ marginTop: 24 }}>
            <div className="panel-head">
              <h3>Réseaux sociaux</h3>
            </div>
            <div className="panel-body">
              <div className="field" style={{ marginBottom: 16 }}>
                <label>Facebook</label>
                <input
                  className="input"
                  value={formData.facebook}
                  onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                  placeholder="https://facebook.com/votreboutique"
                />
              </div>
              <div className="field" style={{ marginBottom: 16 }}>
                <label>Instagram</label>
                <input
                  className="input"
                  value={formData.instagram}
                  onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                  placeholder="https://instagram.com/votreboutique"
                />
              </div>
              <div className="field">
                <label>Twitter / X</label>
                <input
                  className="input"
                  value={formData.twitter}
                  onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                  placeholder="https://twitter.com/votreboutique"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
