"use client";
import { useState } from "react";
import { X, CheckCircle, Clock, AlertTriangle, Wallet, Phone, MapPin } from "lucide-react";
import { EscrowAccount, Distribution, PayoutMethod, DistributionStatus } from "@/lib/data";

interface DistributionDetailModalProps {
  escrowAccount: EscrowAccount | null;
  distributions: Distribution[];
  isOpen: boolean;
  onClose: () => void;
  onProcessPayment: (request: {
    orderId: string;
    beneficiaryType: "fournisseur" | "vendeur" | "livreur";
    amount: number;
    method: PayoutMethod;
    accountDetails: string;
  }) => void;
}

export default function DistributionDetailModal({
  escrowAccount,
  distributions,
  isOpen,
  onClose,
  onProcessPayment,
}: DistributionDetailModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<PayoutMethod>("mobile_money");
  const [accountDetails, setAccountDetails] = useState("");

  if (!isOpen || !escrowAccount) return null;

  const orderDistributions = distributions.filter((d) => d.orderId === escrowAccount.orderId);
  const supplierDistribution = orderDistributions.find((d) => d.beneficiaryType === "fournisseur");
  const sellerDistribution = orderDistributions.find((d) => d.beneficiaryType === "vendeur");
  const deliveryDriverDistribution = orderDistributions.find((d) => d.beneficiaryType === "livreur");

  const supplierPaid = supplierDistribution?.status === "termine";
  const sellerPaid = sellerDistribution?.status === "termine";
  const deliveryDriverPaid = deliveryDriverDistribution?.status === "termine";
  const supplierInProcess = supplierDistribution?.status === "en_cours";
  const sellerInProcess = sellerDistribution?.status === "en_cours";
  const deliveryDriverInProcess = deliveryDriverDistribution?.status === "en_cours";

  const handleSupplierPayment = () => {
    if (!accountDetails.trim()) {
      alert("Veuillez renseigner les coordonnées de paiement.");
      return;
    }
    if (
      !confirm(
        `Confirmer le paiement de ${escrowAccount.supplierAmount.toLocaleString("fr-FR")} FCFA au fournisseur ${escrowAccount.supplierName} ?`
      )
    )
      return;
    onProcessPayment({
      orderId: escrowAccount.orderId,
      beneficiaryType: "fournisseur",
      amount: escrowAccount.supplierAmount,
      method: paymentMethod,
      accountDetails,
    });
    setAccountDetails("");
  };

  const handleSellerPayment = () => {
    if (!accountDetails.trim()) {
      alert("Veuillez renseigner les coordonnées de paiement.");
      return;
    }
    if (
      !confirm(
        `Confirmer le paiement de ${escrowAccount.sellerAmount.toLocaleString("fr-FR")} FCFA au vendeur ${escrowAccount.sellerName} ?`
      )
    )
      return;
    onProcessPayment({
      orderId: escrowAccount.orderId,
      beneficiaryType: "vendeur",
      amount: escrowAccount.sellerAmount,
      method: paymentMethod,
      accountDetails,
    });
    setAccountDetails("");
  };

  const handleDeliveryDriverPayment = () => {
    if (!accountDetails.trim()) {
      alert("Veuillez renseigner les coordonnées de paiement.");
      return;
    }
    if (!escrowAccount.deliveryDriverAmount) {
      alert("Aucun montant à payer au livreur pour cette commande.");
      return;
    }
    if (
      !confirm(
        `Confirmer le paiement de ${escrowAccount.deliveryDriverAmount.toLocaleString("fr-FR")} FCFA au livreur ${escrowAccount.deliveryDriverName} ?`
      )
    )
      return;
    onProcessPayment({
      orderId: escrowAccount.orderId,
      beneficiaryType: "livreur",
      amount: escrowAccount.deliveryDriverAmount,
      method: paymentMethod,
      accountDetails,
    });
    setAccountDetails("");
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" style={{ maxWidth: "900px", maxHeight: "90vh", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2>Fiche de distribution - {escrowAccount.orderId}</h2>
          <button onClick={onClose} style={{ border: 0, background: "none" }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ display: "grid", gap: "20px" }}>
          <div className="panel">
            <div className="panel-head">
              <h3>Informations de la commande</h3>
            </div>
            <div className="panel-body">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", fontSize: "12px" }}>
                <div>
                  <span className="muted">Numéro de commande</span>
                  <strong>{escrowAccount.orderId}</strong>
                </div>
                <div>
                  <span className="muted">Client</span>
                  <strong>{escrowAccount.customerName}</strong>
                </div>
                <div>
                  <span className="muted">Vendeur</span>
                  <strong>{escrowAccount.sellerName}</strong>
                </div>
                <div>
                  <span className="muted">Fournisseur</span>
                  <strong>{escrowAccount.supplierName}</strong>
                </div>
                <div>
                  <span className="muted">Date de blocage</span>
                  <strong>{new Date(escrowAccount.blockedDate).toLocaleDateString("fr-FR")}</strong>
                </div>
                <div>
                  <span className="muted">Statut séquestre</span>
                  <span className={`status ${escrowAccount.status === "eligible_distribution" ? "success" : escrowAccount.status === "fonds_bloques" ? "warning" : "info"}`}>
                    {escrowAccount.status === "fonds_bloques" ? "Fonds bloqués" : escrowAccount.status === "eligible_distribution" ? "Éligible" : escrowAccount.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <h3>Répartition financière</h3>
              <span className="muted" style={{ fontSize: "11px" }}>Fonds séquestrés sur le compte NEXORA</span>
            </div>
            <div className="panel-body">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                  <span className="muted" style={{ fontSize: "11px" }}>Montant total payé</span>
                  <strong style={{ fontSize: "18px", color: "#101d35", display: "block" }}>{escrowAccount.totalAmount.toLocaleString("fr-FR")} FCFA</strong>
                </div>
                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                  <span className="muted" style={{ fontSize: "11px" }}>Montant dû fournisseur</span>
                  <strong style={{ fontSize: "18px", color: "#2563eb", display: "block" }}>{escrowAccount.supplierAmount.toLocaleString("fr-FR")} FCFA</strong>
                </div>
                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                  <span className="muted" style={{ fontSize: "11px" }}>Montant dû vendeur</span>
                  <strong style={{ fontSize: "18px", color: "#16a34a", display: "block" }}>{escrowAccount.sellerAmount.toLocaleString("fr-FR")} FCFA</strong>
                </div>
                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                  <span className="muted" style={{ fontSize: "11px" }}>Commission NEXORA</span>
                  <strong style={{ fontSize: "18px", color: "#7c3aed", display: "block" }}>{escrowAccount.nexoraCommission.toLocaleString("fr-FR")} FCFA</strong>
                </div>
                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                  <span className="muted" style={{ fontSize: "11px" }}>Frais de livraison</span>
                  <strong style={{ fontSize: "18px", color: "#64748b", display: "block" }}>{escrowAccount.deliveryFee.toLocaleString("fr-FR")} FCFA</strong>
                </div>
              </div>
              <div style={{ marginTop: "12px", padding: "12px", background: "#f0fdf4", borderRadius: "6px", border: "1px solid #bbf7d0", fontSize: "11px", color: "#166534" }}>
                <CheckCircle size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                La répartition est équilibrée : {(escrowAccount.supplierAmount + escrowAccount.sellerAmount + escrowAccount.nexoraCommission + escrowAccount.deliveryFee).toLocaleString("fr-FR")} FCFA = {escrowAccount.totalAmount.toLocaleString("fr-FR")} FCFA
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "16px" }}>
            <div className="panel">
              <div className="panel-head">
                <h3>Distribution fournisseur</h3>
                {supplierPaid ? (
                  <span className="status success"><CheckCircle size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> Payé</span>
                ) : supplierInProcess ? (
                  <span className="status info"><Clock size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> En cours</span>
                ) : (
                  <span className="status warning"><Clock size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> En attente</span>
                )}
              </div>
              <div className="panel-body">
                <div style={{ marginBottom: "12px", padding: "10px", background: "#eff6ff", borderRadius: "6px", border: "1px solid #dbeafe", fontSize: "11px", color: "#1e40af" }}>
                  <Wallet size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                  Transfert depuis le compte NEXORA vers le compte du fournisseur
                </div>
                <div style={{ display: "grid", gap: "8px", fontSize: "12px", marginBottom: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Identité du fournisseur</span>
                    <strong>{escrowAccount.supplierName}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Montant à transférer</span>
                    <strong style={{ color: "#dc2626" }}>{escrowAccount.supplierAmount.toLocaleString("fr-FR")} FCFA</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Montant déjà transféré</span>
                    <strong>{supplierDistribution?.amount.toLocaleString("fr-FR") || "0"} FCFA</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Solde à transférer</span>
                    <strong style={{ color: "#dc2626" }}>{(escrowAccount.supplierAmount - (supplierDistribution?.amount || 0)).toLocaleString("fr-FR")} FCFA</strong>
                  </div>
                  {supplierDistribution && (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span className="muted">Moyen de transfert</span>
                        <strong>{supplierDistribution.method}</strong>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span className="muted">Référence de transfert</span>
                        <strong>{supplierDistribution.reference || "—"}</strong>
                      </div>
                    </>
                  )}
                </div>
                {!supplierPaid && !supplierInProcess && (
                  <div style={{ borderTop: "1px solid #edf0f4", paddingTop: "12px" }}>
                    <div className="field" style={{ marginBottom: "10px" }}>
                      <label style={{ fontSize: "11px" }}>Moyen de transfert vers le fournisseur</label>
                      <select
                        className="select"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as PayoutMethod)}
                      >
                        <option value="mobile_money">Mobile Money</option>
                        <option value="wave">Wave</option>
                        <option value="moov_money">Moov Money</option>
                        <option value="orange_money">Orange Money</option>
                        <option value="flooz">Flooz</option>
                        <option value="virement_bancaire">Virement bancaire</option>
                      </select>
                    </div>
                    <div className="field" style={{ marginBottom: "10px" }}>
                      <label style={{ fontSize: "11px" }}>Coordonnées du compte fournisseur (numéro de téléphone / RIB)</label>
                      <input
                        className="input"
                        placeholder="+229 XX XX XX XX XX"
                        value={accountDetails}
                        onChange={(e) => setAccountDetails(e.target.value)}
                      />
                    </div>
                    <button
                      className="btn btn-primary"
                      style={{ width: "100%" }}
                      onClick={handleSupplierPayment}
                      disabled={escrowAccount.status !== "eligible_distribution"}
                    >
                      <Wallet size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                      Transférer au fournisseur
                    </button>
                    {escrowAccount.status !== "eligible_distribution" && (
                      <p className="muted" style={{ fontSize: "10px", marginTop: "8px", color: "#dc2626" }}>
                        <AlertTriangle size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                        La commande n'est pas encore éligible à la distribution
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="panel">
              <div className="panel-head">
                <h3>Distribution vendeur</h3>
                {sellerPaid ? (
                  <span className="status success"><CheckCircle size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> Payé</span>
                ) : sellerInProcess ? (
                  <span className="status info"><Clock size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> En cours</span>
                ) : (
                  <span className="status warning"><Clock size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> En attente</span>
                )}
              </div>
              <div className="panel-body">
                <div style={{ marginBottom: "12px", padding: "10px", background: "#f0fdf4", borderRadius: "6px", border: "1px solid #bbf7d0", fontSize: "11px", color: "#166534" }}>
                  <Wallet size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                  Transfert depuis le compte NEXORA vers le compte du vendeur
                </div>
                <div style={{ display: "grid", gap: "8px", fontSize: "12px", marginBottom: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Identité du vendeur</span>
                    <strong>{escrowAccount.sellerName}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Montant à transférer</span>
                    <strong style={{ color: "#dc2626" }}>{escrowAccount.sellerAmount.toLocaleString("fr-FR")} FCFA</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Montant déjà transféré</span>
                    <strong>{sellerDistribution?.amount.toLocaleString("fr-FR") || "0"} FCFA</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Solde à transférer</span>
                    <strong style={{ color: "#dc2626" }}>{(escrowAccount.sellerAmount - (sellerDistribution?.amount || 0)).toLocaleString("fr-FR")} FCFA</strong>
                  </div>
                  {sellerDistribution && (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span className="muted">Moyen de transfert</span>
                        <strong>{sellerDistribution.method}</strong>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span className="muted">Référence de transfert</span>
                        <strong>{sellerDistribution.reference || "—"}</strong>
                      </div>
                    </>
                  )}
                </div>
                {!sellerPaid && !sellerInProcess && (
                  <div style={{ borderTop: "1px solid #edf0f4", paddingTop: "12px" }}>
                    <div className="field" style={{ marginBottom: "10px" }}>
                      <label style={{ fontSize: "11px" }}>Moyen de transfert vers le vendeur</label>
                      <select
                        className="select"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as PayoutMethod)}
                      >
                        <option value="mobile_money">Mobile Money</option>
                        <option value="wave">Wave</option>
                        <option value="moov_money">Moov Money</option>
                        <option value="orange_money">Orange Money</option>
                        <option value="flooz">Flooz</option>
                        <option value="virement_bancaire">Virement bancaire</option>
                      </select>
                    </div>
                    <div className="field" style={{ marginBottom: "10px" }}>
                      <label style={{ fontSize: "11px" }}>Coordonnées du compte vendeur (numéro de téléphone / RIB)</label>
                      <input
                        className="input"
                        placeholder="+229 XX XX XX XX XX"
                        value={accountDetails}
                        onChange={(e) => setAccountDetails(e.target.value)}
                      />
                    </div>
                    <button
                      className="btn btn-primary"
                      style={{ width: "100%" }}
                      onClick={handleSellerPayment}
                      disabled={escrowAccount.status !== "eligible_distribution"}
                    >
                      <Wallet size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                      Transférer au vendeur
                    </button>
                    {escrowAccount.status !== "eligible_distribution" && (
                      <p className="muted" style={{ fontSize: "10px", marginTop: "8px", color: "#dc2626" }}>
                        <AlertTriangle size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                        La commande n'est pas encore éligible à la distribution
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {escrowAccount.deliveryDriverId && (
            <div className="panel">
              <div className="panel-head">
                <h3>Distribution livreur</h3>
                {deliveryDriverPaid ? (
                  <span className="status success"><CheckCircle size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> Payé</span>
                ) : deliveryDriverInProcess ? (
                  <span className="status info"><Clock size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> En cours</span>
                ) : (
                  <span className="status warning"><Clock size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> En attente</span>
                )}
              </div>
              <div className="panel-body">
                <div style={{ marginBottom: "12px", padding: "10px", background: "#fef3c7", borderRadius: "6px", border: "1px solid #fcd34d", fontSize: "11px", color: "#92400e" }}>
                  <Wallet size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                  Transfert depuis le compte NEXORA vers le compte du livreur
                </div>
                <div style={{ display: "grid", gap: "8px", fontSize: "12px", marginBottom: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Identité du livreur</span>
                    <strong>{escrowAccount.deliveryDriverName}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Montant à transférer</span>
                    <strong style={{ color: "#dc2626" }}>{(escrowAccount.deliveryDriverAmount || 0).toLocaleString("fr-FR")} FCFA</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Montant déjà transféré</span>
                    <strong>{deliveryDriverDistribution?.amount.toLocaleString("fr-FR") || "0"} FCFA</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">Solde à transférer</span>
                    <strong style={{ color: "#dc2626" }}>{((escrowAccount.deliveryDriverAmount || 0) - (deliveryDriverDistribution?.amount || 0)).toLocaleString("fr-FR")} FCFA</strong>
                  </div>
                  {deliveryDriverDistribution && (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span className="muted">Moyen de transfert</span>
                        <strong>{deliveryDriverDistribution.method}</strong>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span className="muted">Référence de transfert</span>
                        <strong>{deliveryDriverDistribution.reference || "—"}</strong>
                      </div>
                    </>
                  )}
                </div>
                {!deliveryDriverPaid && !deliveryDriverInProcess && escrowAccount.deliveryDriverAmount && (
                  <div style={{ borderTop: "1px solid #edf0f4", paddingTop: "12px" }}>
                    <div className="field" style={{ marginBottom: "10px" }}>
                      <label style={{ fontSize: "11px" }}>Moyen de transfert vers le livreur</label>
                      <select
                        className="select"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as PayoutMethod)}
                      >
                        <option value="mobile_money">Mobile Money</option>
                        <option value="wave">Wave</option>
                        <option value="moov_money">Moov Money</option>
                        <option value="orange_money">Orange Money</option>
                        <option value="flooz">Flooz</option>
                        <option value="virement_bancaire">Virement bancaire</option>
                      </select>
                    </div>
                    <div className="field" style={{ marginBottom: "10px" }}>
                      <label style={{ fontSize: "11px" }}>Coordonnées du compte livreur (numéro de téléphone / RIB)</label>
                      <input
                        className="input"
                        placeholder="+229 XX XX XX XX XX"
                        value={accountDetails}
                        onChange={(e) => setAccountDetails(e.target.value)}
                      />
                    </div>
                    <button
                      className="btn btn-primary"
                      style={{ width: "100%" }}
                      onClick={handleDeliveryDriverPayment}
                      disabled={escrowAccount.status !== "eligible_distribution"}
                    >
                      <Wallet size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                      Transférer au livreur
                    </button>
                    {escrowAccount.status !== "eligible_distribution" && (
                      <p className="muted" style={{ fontSize: "10px", marginTop: "8px", color: "#dc2626" }}>
                        <AlertTriangle size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                        La commande n'est pas encore éligible à la distribution
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="panel">
            <div className="panel-head">
              <h3>Historique des montants déclarés</h3>
            </div>
            <div className="panel-body">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "8px", fontSize: "11px" }}>
                <div style={{ padding: "10px", background: "#f8fafc", borderRadius: "6px" }}>
                  <span className="muted">Montant proposé fournisseur</span>
                  <strong>{escrowAccount.supplierAmount.toLocaleString("fr-FR")} FCFA</strong>
                </div>
                <div style={{ padding: "10px", background: "#f8fafc", borderRadius: "6px" }}>
                  <span className="muted">Marge définie vendeur</span>
                  <strong>{(escrowAccount.sellerAmount - escrowAccount.supplierAmount).toLocaleString("fr-FR")} FCFA</strong>
                </div>
                <div style={{ padding: "10px", background: "#f8fafc", borderRadius: "6px" }}>
                  <span className="muted">Montant contractuel</span>
                  <strong>{escrowAccount.totalAmount.toLocaleString("fr-FR")} FCFA</strong>
                </div>
                <div style={{ padding: "10px", background: "#f8fafc", borderRadius: "6px" }}>
                  <span className="muted">Montant effectivement dû</span>
                  <strong>{escrowAccount.totalAmount.toLocaleString("fr-FR")} FCFA</strong>
                </div>
                <div style={{ padding: "10px", background: "#f8fafc", borderRadius: "6px" }}>
                  <span className="muted">Montant distribué</span>
                  <strong>{((supplierDistribution?.amount || 0) + (sellerDistribution?.amount || 0)).toLocaleString("fr-FR")} FCFA</strong>
                </div>
                <div style={{ padding: "10px", background: "#f8fafc", borderRadius: "6px" }}>
                  <span className="muted">Solde restant</span>
                  <strong style={{ color: "#dc2626" }}>{(escrowAccount.totalAmount - (supplierDistribution?.amount || 0) - (sellerDistribution?.amount || 0)).toLocaleString("fr-FR")} FCFA</strong>
                </div>
              </div>
              <p className="muted" style={{ fontSize: "10px", marginTop: "10px" }}>
                Les montants contractuels ont été enregistrés au moment de la commande et sont conservés comme photographie financière de la transaction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
