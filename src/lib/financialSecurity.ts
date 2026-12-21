import { EscrowAccount, Distribution, EscrowStatus, PayoutMethod } from "./data";

export class FinancialSecurityError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FinancialSecurityError";
  }
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateEligibilityForDistribution(escrowAccount: EscrowAccount): ValidationResult {
  if (escrowAccount.status !== "eligible_distribution") {
    return {
      valid: false,
      error: `La commande n'est pas éligible à la distribution. Statut actuel: ${escrowAccount.status}`,
    };
  }

  if (escrowAccount.disputeId) {
    return {
      valid: false,
      error: "La commande est en litige. La distribution est bloquée.",
    };
  }

  return { valid: true };
}

export function validatePaymentAmount(
  escrowAccount: EscrowAccount,
  beneficiaryType: "fournisseur" | "vendeur" | "livreur",
  amount: number,
): ValidationResult {
  const expectedAmount = beneficiaryType === "fournisseur"
    ? escrowAccount.supplierAmount
    : beneficiaryType === "vendeur"
    ? escrowAccount.sellerAmount
    : escrowAccount.deliveryDriverAmount || 0;

  if (amount <= 0) {
    return {
      valid: false,
      error: "Le montant doit être supérieur à 0.",
    };
  }

  if (amount > expectedAmount) {
    return {
      valid: false,
      error: `Le montant demandé (${amount.toLocaleString("fr-FR")} FCFA) dépasse le montant dû (${expectedAmount.toLocaleString("fr-FR")} FCFA).`,
    };
  }

  return { valid: true };
}

export function validateNoDoublePayment(
  escrowAccount: EscrowAccount,
  beneficiaryType: "fournisseur" | "vendeur" | "livreur",
  existingDistributions: Distribution[],
): ValidationResult {
  const existingPayments = existingDistributions.filter(
    (d) => d.orderId === escrowAccount.orderId && d.beneficiaryType === beneficiaryType
  );

  const alreadyPaid = existingPayments
    .filter((d) => d.status === "termine")
    .reduce((sum, d) => sum + d.amount, 0);

  const expectedAmount = beneficiaryType === "fournisseur"
    ? escrowAccount.supplierAmount
    : beneficiaryType === "vendeur"
    ? escrowAccount.sellerAmount
    : escrowAccount.deliveryDriverAmount || 0;

  if (alreadyPaid >= expectedAmount) {
    return {
      valid: false,
      error: `Le bénéficiaire a déjà été payé en totalité (${alreadyPaid.toLocaleString("fr-FR")} FCFA).`,
    };
  }

  const pendingPayments = existingPayments.filter(
    (d) => d.status === "en_attente" || d.status === "en_cours"
  );

  if (pendingPayments.length > 0) {
    return {
      valid: false,
      error: "Un paiement est déjà en cours pour ce bénéficiaire.",
    };
  }

  return { valid: true };
}

export function validatePaymentMethod(method: PayoutMethod, accountDetails: string): ValidationResult {
  const requiredLength = 10;
  const phoneRegex = /^\+?[0-9]{10,15}$/;
  const bankAccountRegex = /^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/;

  if (!accountDetails || accountDetails.trim().length < requiredLength) {
    return {
      valid: false,
      error: `Les coordonnées de paiement doivent contenir au moins ${requiredLength} caractères.`,
    };
  }

  if (method === "virement_bancaire") {
    if (!bankAccountRegex.test(accountDetails.replace(/\s/g, ""))) {
      return {
        valid: false,
        error: "Le format du RIB/IBAN est invalide.",
      };
    }
  } else {
    if (!phoneRegex.test(accountDetails.replace(/\s/g, ""))) {
      return {
        valid: false,
        error: "Le format du numéro de téléphone est invalide.",
      };
    }
  }

  return { valid: true };
}

export function validateDistributionComplete(
  escrowAccount: EscrowAccount,
  distributions: Distribution[],
): ValidationResult {
  const supplierPaid = distributions
    .filter((d) => d.orderId === escrowAccount.orderId && d.beneficiaryType === "fournisseur" && d.status === "termine")
    .reduce((sum, d) => sum + d.amount, 0);

  const sellerPaid = distributions
    .filter((d) => d.orderId === escrowAccount.orderId && d.beneficiaryType === "vendeur" && d.status === "termine")
    .reduce((sum, d) => sum + d.amount, 0);

  const deliveryDriverPaid = distributions
    .filter((d) => d.orderId === escrowAccount.orderId && d.beneficiaryType === "livreur" && d.status === "termine")
    .reduce((sum, d) => sum + d.amount, 0);

  const totalPaid = supplierPaid + sellerPaid + deliveryDriverPaid;
  const totalDue = escrowAccount.supplierAmount + escrowAccount.sellerAmount + (escrowAccount.deliveryDriverAmount || 0);

  if (totalPaid >= totalDue) {
    return { valid: true };
  }

  return {
    valid: false,
    error: `La distribution n'est pas complète. Payé: ${totalPaid.toLocaleString("fr-FR")} FCFA, Dû: ${totalDue.toLocaleString("fr-FR")} FCFA`,
  };
}

export function calculateRemainingBalance(
  escrowAccount: EscrowAccount,
  beneficiaryType: "fournisseur" | "vendeur" | "livreur",
  distributions: Distribution[],
): number {
  const paid = distributions
    .filter((d) => d.orderId === escrowAccount.orderId && d.beneficiaryType === beneficiaryType && d.status === "termine")
    .reduce((sum, d) => sum + d.amount, 0);

  const due = beneficiaryType === "fournisseur"
    ? escrowAccount.supplierAmount
    : beneficiaryType === "vendeur"
    ? escrowAccount.sellerAmount
    : escrowAccount.deliveryDriverAmount || 0;
  return due - paid;
}

export function validateBeforeProcessingPayment(
  escrowAccount: EscrowAccount,
  beneficiaryType: "fournisseur" | "vendeur" | "livreur",
  amount: number,
  method: PayoutMethod,
  accountDetails: string,
  existingDistributions: Distribution[],
): ValidationResult {
  const eligibilityCheck = validateEligibilityForDistribution(escrowAccount);
  if (!eligibilityCheck.valid) return eligibilityCheck;

  const amountCheck = validatePaymentAmount(escrowAccount, beneficiaryType, amount);
  if (!amountCheck.valid) return amountCheck;

  const doublePaymentCheck = validateNoDoublePayment(escrowAccount, beneficiaryType, existingDistributions);
  if (!doublePaymentCheck.valid) return doublePaymentCheck;

  const methodCheck = validatePaymentMethod(method, accountDetails);
  if (!methodCheck.valid) return methodCheck;

  return { valid: true };
}

export function createFinancialAuditLog(
  action: string,
  orderId: string,
  amount: number,
  beneficiaryType: string,
  administrator: string,
  details?: string,
): string {
  const timestamp = new Date().toISOString();
  const logEntry = JSON.stringify({
    timestamp,
    action,
    orderId,
    amount,
    beneficiaryType,
    administrator,
    details,
  });
  return logEntry;
}
