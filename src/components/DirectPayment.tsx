"use client";
import { useState } from "react";
import { Wallet, Send, Search, CheckCircle, AlertTriangle } from "lucide-react";
import { PayoutMethod } from "@/lib/data";

interface Beneficiary {
  id: string;
  name: string;
  type: "fournisseur" | "vendeur" | "livreur";
  balance?: number;
}

interface DirectPaymentProps {
  users: any[];
  onProcessDirectPayment: (payment: {
    beneficiaryId: string;
    beneficiaryName: string;
    beneficiaryType: "fournisseur" | "vendeur" | "livreur";
    amount: number;
    method: PayoutMethod;
    accountDetails: string;
  }) => void;
}

export default function DirectPayment({ users, onProcessDirectPayment }: DirectPaymentProps) {
  const [selectedType, setSelectedType] = useState<"fournisseur" | "vendeur" | "livreur">("vendeur");
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PayoutMethod>("mobile_money");
  const [accountDetails, setAccountDetails] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmationStep, setConfirmationStep] = useState(false);

  const filteredUsers = users.filter((u) => {
    if (u.role !== selectedType) return false;
    if (searchQuery && !u.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleSelectBeneficiary = (user: any) => {
    setSelectedBeneficiary({
      id: user.id,
      name: user.name,
      type: selectedType,
      balance: Math.floor(Math.random() * 500000),
    });
    setConfirmationStep(false);
  };

  const handleInitiatePayment = () => {
    if (!selectedBeneficiary || !amount || !accountDetails) {
      alert("Veuillez remplir tous les champs requis.");
      return;
    }
    setConfirmationStep(true);
  };

  const handleConfirmPayment = () => {
    if (!selectedBeneficiary) return;

    const paymentAmount = parseFloat(amount);
    if (isNaN(paymentAmount) || paymentAmount <= 0) {
      alert("Le montant doit être supérieur à 0.");
      return;
    }

    if (
      !confirm(
        `Confirmer le paiement de ${paymentAmount.toLocaleString("fr-FR")} FCFA à ${selectedBeneficiary.name} (${selectedBeneficiary.type}) ?`
      )
    )
      return;

    onProcessDirectPayment({
      beneficiaryId: selectedBeneficiary.id,
      beneficiaryName: selectedBeneficiary.name,
      beneficiaryType: selectedBeneficiary.type,
      amount: paymentAmount,
      method: paymentMethod,
      accountDetails,
    });

    // Reset form
    setSelectedBeneficiary(null);
    setAmount("");
    setAccountDetails("");
    setConfirmationStep(false);
  };

  const typeLabels = {
    fournisseur: "Fournisseurs",
    vendeur: "Vendeurs",
    livreur: "Livreurs",
  };

  const typeColors = {
    fournisseur: "#2563eb",
    vendeur: "#16a34a",
    livreur: "#f59e0b",
  };

  return (
    <div style={{ display: "grid", gap: "20px" }}>
      <div className="panel">
        <div className="panel-head">
          <h3>Paiement direct aux bénéficiaires</h3>
          <span className="muted" style={{ fontSize: "11px" }}>Envoyez de l'argent directement aux vendeurs, livreurs ou fournisseurs</span>
        </div>
        <div className="panel-body">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "20px" }}>
            {(["fournisseur", "vendeur", "livreur"] as const).map((type) => (
              <button
                key={type}
                className={`btn ${selectedType === type ? "btn-primary" : "btn-outline"}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  justifyContent: "center",
                  padding: "12px",
                  border: selectedType === type ? `2px solid ${typeColors[type]}` : "1px solid #e7ebf1",
                }}
                onClick={() => {
                  setSelectedType(type);
                  setSelectedBeneficiary(null);
                  setConfirmationStep(false);
                }}
              >
                <Wallet size={16} />
                <span>{typeLabels[type]}</span>
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px" }}>
            <div>
              <div className="field" style={{ marginBottom: "12px" }}>
                <label style={{ fontSize: "11px", marginBottom: "6px", display: "block" }}>Rechercher un {selectedType}</label>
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
                    className="input"
                    style={{ paddingLeft: 31 }}
                    placeholder={`Rechercher par nom...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ maxHeight: "300px", overflowY: "auto", border: "1px solid #e7ebf1", borderRadius: "8px" }}>
                {filteredUsers.length === 0 ? (
                  <div style={{ padding: "20px", textAlign: "center", color: "#64748b" }}>
                    Aucun {selectedType} trouvé
                  </div>
                ) : (
                  filteredUsers.map((user) => (
                    <div
                      key={user.id}
                      onClick={() => handleSelectBeneficiary(user)}
                      style={{
                        padding: "12px",
                        borderBottom: "1px solid #f1f5f9",
                        cursor: "pointer",
                        background: selectedBeneficiary?.id === user.id ? "#f0fdf4" : "white",
                        transition: "background 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        if (selectedBeneficiary?.id !== user.id) {
                          e.currentTarget.style.background = "#f8fafc";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedBeneficiary?.id !== user.id) {
                          e.currentTarget.style.background = "white";
                        }
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <strong style={{ fontSize: "13px" }}>{user.name}</strong>
                          <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>{user.email}</div>
                        </div>
                        {selectedBeneficiary?.id === user.id && (
                          <CheckCircle size={16} style={{ color: "#16a34a" }} />
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div>
              {selectedBeneficiary ? (
                confirmationStep ? (
                  <div style={{ padding: "16px", background: "#fef3c7", borderRadius: "8px", border: "1px solid #fcd34d" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                      <AlertTriangle size={16} style={{ color: "#92400e" }} />
                      <strong style={{ fontSize: "12px", color: "#92400e" }}>Confirmation de paiement</strong>
                    </div>
                    <div style={{ fontSize: "11px", color: "#78350f", marginBottom: "12px" }}>
                      <div style={{ marginBottom: "4px" }}><strong>Bénéficiaire:</strong> {selectedBeneficiary.name}</div>
                      <div style={{ marginBottom: "4px" }}><strong>Type:</strong> {typeLabels[selectedBeneficiary.type]}</div>
                      <div style={{ marginBottom: "4px" }}><strong>Montant:</strong> {parseFloat(amount).toLocaleString("fr-FR")} FCFA</div>
                      <div style={{ marginBottom: "4px" }}><strong>Méthode:</strong> {paymentMethod}</div>
                      <div><strong>Compte:</strong> {accountDetails.substring(0, 3)}***</div>
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        className="btn btn-primary"
                        style={{ flex: 1, fontSize: "11px" }}
                        onClick={handleConfirmPayment}
                      >
                        <Send size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                        Confirmer
                      </button>
                      <button
                        className="btn btn-outline"
                        style={{ flex: 1, fontSize: "11px" }}
                        onClick={() => setConfirmationStep(false)}
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "grid", gap: "12px" }}>
                    <div style={{ padding: "12px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                      <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>Bénéficiaire sélectionné</div>
                      <strong style={{ fontSize: "13px" }}>{selectedBeneficiary.name}</strong>
                      <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>{typeLabels[selectedBeneficiary.type]}</div>
                    </div>

                    <div className="field">
                      <label style={{ fontSize: "11px", marginBottom: "6px", display: "block" }}>Montant (FCFA)</label>
                      <input
                        className="input"
                        type="number"
                        placeholder="Ex: 50000"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </div>

                    <div className="field">
                      <label style={{ fontSize: "11px", marginBottom: "6px", display: "block" }}>Moyen de paiement</label>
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

                    <div className="field">
                      <label style={{ fontSize: "11px", marginBottom: "6px", display: "block" }}>Coordonnées du compte</label>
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
                      onClick={handleInitiatePayment}
                      disabled={!amount || !accountDetails}
                    >
                      <Send size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                      Envoyer l'argent
                    </button>
                  </div>
                )
              ) : (
                <div style={{ padding: "20px", textAlign: "center", color: "#64748b", background: "#f8fafc", borderRadius: "8px" }}>
                  <Wallet size={32} style={{ display: "block", margin: "0 auto 12px", color: "#94a3b8" }} />
                  <div style={{ fontSize: "12px" }}>Sélectionnez un {selectedType} pour effectuer un paiement</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Informations importantes</h3>
        </div>
        <div className="panel-body">
          <div style={{ display: "grid", gap: "12px", fontSize: "11px", color: "#64748b" }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "start" }}>
              <CheckCircle size={14} style={{ color: "#16a34a", marginTop: "2px" }} />
              <span>Les paiements directs sont immédiats et ne nécessitent pas de validation préalable.</span>
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "start" }}>
              <CheckCircle size={14} style={{ color: "#16a34a", marginTop: "2px" }} />
              <span>Assurez-vous de vérifier les coordonnées du bénéficiaire avant de confirmer le paiement.</span>
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "start" }}>
              <AlertTriangle size={14} style={{ color: "#f59e0b", marginTop: "2px" }} />
              <span>Les paiements directs ne sont pas liés à des commandes spécifiques et sont déduits du solde plateforme.</span>
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "start" }}>
              <AlertTriangle size={14} style={{ color: "#f59e0b", marginTop: "2px" }} />
              <span>Conservez les références de transaction pour tout suivi ou réclamation.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
