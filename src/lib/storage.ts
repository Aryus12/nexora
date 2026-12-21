"use client";
import { demoUsers, products, sites, roles, Role, Product, Order, OrderStatus, Shop, EscrowAccount, Distribution, Dispute, EscrowStatus, PayoutMethod, DistributionStatus, AffiliateSite, AffiliateSiteProduct, AffiliateSiteAccess, AffiliateLink, AffiliateClick, AffiliateConversion, AffiliateCommission, AffiliateAccessPayment, Message, Conversation, MessageType, MessageStatus } from "./data";
const KEY = "nexora-demo-v1";
export interface ImportedProduct {
  productId: string;
  supplierId: string;
  supplierName: string;
  supplierCost: number;
  sellerPrice: number;
  sellerName?: string;
  customTitle?: string;
  customDescription?: string;
  visible: boolean;
  importedAt: string;
  syncStatus: "synced" | "pending" | "unavailable";
}
export type State = {
  users: any[];
  session: any | null;
  products: Product[];
  orders: Order[];
  cart: any[];
  favorites: string[];
  ownedSites: string[];
  transactions: any[];
  commissions: any[];
  missions: any[];
  activity: any[];
  importedProducts: ImportedProduct[];
  shops: Shop[];
  escrowAccounts: EscrowAccount[];
  distributions: Distribution[];
  disputes: Dispute[];
  affiliateSites: AffiliateSite[];
  affiliateSiteAccess: AffiliateSiteAccess[];
  affiliateLinks: AffiliateLink[];
  affiliateClicks: AffiliateClick[];
  affiliateConversions: AffiliateConversion[];
  affiliateCommissions: AffiliateCommission[];
  affiliateAccessPayments: AffiliateAccessPayment[];
  messages: Message[];
  conversations: Conversation[];
};
export const initialState: State = {
  users: [
    ...demoUsers.map((u, i) => ({
      id: `USR-${i + 1}`,
      email: u[0],
      name: u[1],
      role: u[2],
      status: "Actif",
    })),
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `FOU-${i + 2}`,
      email: `fournisseur${i + 2}@demo.com`,
      name: `Fournisseur partenaire ${i + 2}`,
      role: "fournisseur",
      status: "Actif",
    })),
    ...Array.from({ length: 14 }, (_, i) => ({
      id: `VEN-${i + 2}`,
      email: `vendeur${i + 2}@demo.com`,
      name: `Boutique partenaire ${i + 2}`,
      role: "vendeur",
      status: "Actif",
    })),
    ...Array.from({ length: 29 }, (_, i) => ({
      id: `CLI-${i + 2}`,
      email: `client${i + 2}@demo.com`,
      name: `Client ${i + 2}`,
      role: "client",
      status: "Actif",
    })),
    ...Array.from({ length: 7 }, (_, i) => ({
      id: `LIV-${i + 2}`,
      email: `livreur${i + 2}@demo.com`,
      name: `Livreur partenaire ${i + 2}`,
      role: "livreur",
      status: "Actif",
    })),
    ...Array.from({ length: 19 }, (_, i) => ({
      id: `AFF-${i + 2}`,
      email: `affilie${i + 2}@demo.com`,
      name: `Affilié partenaire ${i + 2}`,
      role: "affilie",
      status: "Actif",
    })),
  ],
  session: null,
  products: [...products.slice(0, 10)],
  orders: Array.from({ length: 20 }, (_, i) => {
    const product = products[i % products.length];
    const qty = (i % 3) + 1;
    const sellerPrice = product.price;
    const supplierCost = product.cost;
    return {
      id: `NX-${2026000 + i}`,
      customerId: `CLI-${(i % 29) + 2}`,
      customerName: ["Aminata K.", "Jean A.", "Mariam S.", "David T."][i % 4],
      sellerId: `VEN-${(i % 14) + 2}`,
      sellerName: ["Nexora Store", "Urban Market", "Maison Élégante"][i % 3],
      items: [
        {
          productId: product.id,
          productName: product.name,
          productImage: product.images?.[0],
          category: product.category,
          quantity: qty,
          sellerPrice,
          supplierCost,
          supplierId: product.supplierId || "FOU-001",
          supplierName: product.supplier,
        },
      ],
      deliveryAddress: {
        fullName: ["Aminata K.", "Jean A.", "Mariam S.", "David T."][i % 4],
        phone: "+229 90 00 00 00",
        address: `Quartier ${["Cadjèhoun", "Akpakpa", "Fidjrossè", "Ganhi"][i % 4]}`,
        city: "Cotonou",
        instructions: i % 2 === 0 ? "Sonnette à gauche" : undefined,
      },
      totalAmount: sellerPrice * qty,
      totalCost: supplierCost * qty,
      deliveryFee: 1500,
      margin: (sellerPrice - supplierCost) * qty,
      status: [
        "nouvelle",
        "en_attente_confirmation",
        "confirmee",
        "en_preparation",
        "expediee",
        "en_livraison",
        "livree",
      ][i % 7] as OrderStatus,
      createdAt: new Date(2026, 10, 1 + i).toISOString(),
      updatedAt: new Date(2026, 10, 1 + i).toISOString(),
      paymentStatus: i % 3 === 0 ? "payee" : "en_attente",
      paymentDate: i % 3 === 0 ? new Date(2026, 10, 1 + i).toISOString() : undefined,
      events: [
        {
          id: `EVT-${i}-1`,
          status: "nouvelle" as OrderStatus,
          date: new Date(2026, 10, 1 + i).toISOString(),
          author: "Client",
          authorRole: "client" as Role,
          notes: "Commande passée",
        },
      ],
      supplierNotified: i % 2 === 0,
      trackingNumber: i > 10 ? `TRK-${1000 + i}` : undefined,
    };
  }),
  cart: [],
  favorites: ["PRD-001", "PRD-004"],
  ownedSites: ["SITE-01", "SITE-03"],
  transactions: [
    {
      id: "TRX-001",
      label: "Vente commande NX-2026001",
      amount: 28900,
      status: "Confirmée",
      date: "28/11/2026",
    },
    {
      id: "TRX-002",
      label: "Accès Nexora Beauty",
      amount: 4000,
      status: "Confirmée",
      date: "27/11/2026",
    },
  ],
  commissions: [
    {
      id: "COM-001",
      site: "Nexora Fashion",
      amount: 4200,
      status: "Disponible",
      date: "28/11/2026",
    },
    {
      id: "COM-002",
      site: "Nexora Beauty",
      amount: 1800,
      status: "En attente",
      date: "29/11/2026",
    },
  ],
  missions: [
    {
      id: "MIS-001",
      order: "NX-2026002",
      pickup: "Entrepôt Global Tech, Cotonou",
      drop: "Cadjèhoun, Cotonou",
      status: "Disponible",
    },
    {
      id: "MIS-002",
      order: "NX-2026005",
      pickup: "Zone commerciale, Akpakpa",
      drop: "Fidjrossè, Cotonou",
      status: "Disponible",
    },
  ],
  activity: [],
  importedProducts: [],
  escrowAccounts: Array.from({ length: 15 }, (_, i) => {
    const product = products[i % products.length];
    const totalAmount = product.price * ((i % 3) + 1);
    const supplierAmount = product.cost * ((i % 3) + 1);
    const sellerAmount = (product.price - product.cost) * ((i % 3) + 1);
    const deliveryFee = 1500;
    const deliveryDriverAmount = Math.round(deliveryFee * 0.8);
    const nexoraCommission = Math.round(totalAmount * 0.05);
    return {
      orderId: `NX-${2026000 + i}`,
      customerId: `CLI-${(i % 29) + 2}`,
      customerName: ["Aminata K.", "Jean A.", "Mariam S.", "David T."][i % 4],
      sellerId: `VEN-${(i % 14) + 2}`,
      sellerName: ["Nexora Store", "Urban Market", "Maison Élégante"][i % 3],
      supplierId: product.supplierId || "FOU-001",
      supplierName: product.supplier,
      deliveryDriverId: `LIV-${(i % 7) + 2}`,
      deliveryDriverName: ["David T.", "Kofi A.", "Amadou B.", "Yao K.", "Felix M.", "Emmanuel D.", "Christian N."][i % 7],
      totalAmount,
      supplierAmount,
      sellerAmount,
      deliveryDriverAmount,
      nexoraCommission,
      deliveryFee,
      status: [
        "fonds_bloques",
        "eligible_distribution",
        "en_cours_distribution",
        "partiellement_distribue",
        "totalement_distribue",
      ][i % 5] as EscrowStatus,
      blockedDate: new Date(2026, 10, 1 + i).toISOString(),
      eligibleDate: i > 5 ? new Date(2026, 10, 5 + i).toISOString() : undefined,
      releaseDate: i > 10 ? new Date(2026, 10, 8 + i).toISOString() : undefined,
    };
  }),
  distributions: Array.from({ length: 15 }, (_, i) => {
    const methods: PayoutMethod[] = ["mobile_money", "wave", "moov_money", "orange_money", "flooz", "virement_bancaire"];
    const statuses: DistributionStatus[] = ["en_attente", "en_cours", "termine", "echoue"];
    const types = ["fournisseur", "vendeur", "livreur"] as const;
    const type = types[i % 3];
    return {
      id: `DIST-${1000 + i}`,
      orderId: `NX-${2026000 + (i % 15)}`,
      beneficiaryId: type === "fournisseur"
        ? `FOU-${(i % 5) + 1}`
        : type === "vendeur"
        ? `VEN-${(i % 14) + 2}`
        : `LIV-${(i % 7) + 2}`,
      beneficiaryName: type === "fournisseur"
        ? ["Global Tech Supply", "Moda Distribution", "Home&Co"][i % 3]
        : type === "vendeur"
        ? ["Nexora Store", "Urban Market", "Maison Élégante"][i % 3]
        : ["David T.", "Kofi A.", "Amadou B."][i % 3],
      beneficiaryType: type,
      amount: 10000 + (i * 5000),
      method: methods[i % methods.length],
      accountDetails: "+229 90 00 00 00",
      status: statuses[i % statuses.length],
      reference: i % 3 === 0 ? `REF-${2026000 + i}` : undefined,
      initiatedBy: "admin@nexora.demo",
      initiatedAt: new Date(2026, 10, 1 + i).toISOString(),
      completedAt: i % 3 === 0 ? new Date(2026, 10, 2 + i).toISOString() : undefined,
      failedReason: i % 4 === 3 ? "Solde insuffisant" : undefined,
    };
  }),
  disputes: Array.from({ length: 5 }, (_, i) => ({
    id: `DSP-${1000 + i}`,
    orderId: `NX-${2026000 + (i % 15)}`,
    orderAmount: 15000 + (i * 10000),
    customerId: `CLI-${(i % 29) + 2}`,
    customerName: ["Aminata K.", "Jean A.", "Mariam S.", "David T."][i % 4],
    reason: ["Produit non conforme", "Produit endommagé", "Non livré", "Erreur de commande", "Autre"][i % 5],
    description: "Le client signale un problème avec la commande reçue.",
    status: ["ouvert", "en_investigation", "resolu", "rejete", "ferme"][i % 5] as any,
    createdAt: new Date(2026, 10, 1 + i).toISOString(),
    resolvedAt: i > 2 ? new Date(2026, 10, 5 + i).toISOString() : undefined,
    resolution: i > 2 ? "Remboursement partiel accordé" : undefined,
    refundAmount: i > 2 ? 5000 + (i * 2000) : undefined,
    refundStatus: i > 2 ? "traite" : undefined,
    adminId: "admin@nexora.demo",
  })),
  affiliateSites: [
    {
      id: "ASITE-001",
      name: "Nexora Fashion",
      slug: "nexora-fashion",
      description: "Mode, accessoires et tendances du quotidien pour les affiliés passionnés de mode.",
      category: "Mode",
      coverImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
      logo: undefined,
      accessType: "payant",
      accessFee: 5000,
      status: "publie",
      maxProducts: 100,
      createdBy: "admin@nexora.demo",
      createdAt: new Date(2026, 0, 1).toISOString(),
      updatedAt: new Date(2026, 0, 1).toISOString(),
      products: Array.from({ length: 5 }, (_, i) => ({
        id: `APRD-${i + 1}`,
        siteId: "ASITE-001",
        name: ["Robe été élégante", "Sac à main cuir", "Chaussures talons", "Accessoires mode", "Montre tendance"][i],
        image: `https://images.unsplash.com/photo-${1510000000000 + i * 100000000}?w=400`,
        description: "Produit de mode sélectionné pour notre catalogue d'affiliation.",
        price: 15000 + (i * 5000),
        externalLink: `https://example.com/product-${i}`,
        commissionType: "percentage" as const,
        commissionValue: 12,
        status: "actif" as const,
        order: i,
        createdAt: new Date(2026, 0, 1).toISOString(),
        updatedAt: new Date(2026, 0, 1).toISOString(),
      })),
    },
    {
      id: "ASITE-002",
      name: "Nexora Electronics",
      slug: "nexora-electronics",
      description: "Équipements connectés, accessoires et high-tech pour les tech-savvy.",
      category: "Électronique",
      coverImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
      logo: undefined,
      accessType: "payant",
      accessFee: 7500,
      status: "publie",
      maxProducts: 100,
      createdBy: "admin@nexora.demo",
      createdAt: new Date(2026, 0, 15).toISOString(),
      updatedAt: new Date(2026, 0, 15).toISOString(),
      products: Array.from({ length: 4 }, (_, i) => ({
        id: `APRD-${i + 6}`,
        siteId: "ASITE-002",
        name: ["Smartphone dernière génération", "Écouteurs Bluetooth", "Tablette tactile", "Montre connectée"][i],
        image: `https://images.unsplash.com/photo-${1520000000000 + i * 100000000}?w=400`,
        description: "Produit électronique sélectionné pour notre catalogue d'affiliation.",
        price: 25000 + (i * 10000),
        externalLink: `https://example.com/product-${i + 5}`,
        commissionType: "percentage" as const,
        commissionValue: 10,
        status: "actif" as const,
        order: i,
        createdAt: new Date(2026, 0, 15).toISOString(),
        updatedAt: new Date(2026, 0, 15).toISOString(),
      })),
    },
    {
      id: "ASITE-003",
      name: "Nexora Beauty",
      slug: "nexora-beauty",
      description: "Soins, beauté et bien-être pour prendre soin de soi.",
      category: "Beauté",
      coverImage: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800",
      logo: undefined,
      accessType: "gratuit",
      accessFee: 0,
      status: "publie",
      maxProducts: 100,
      createdBy: "admin@nexora.demo",
      createdAt: new Date(2026, 1, 1).toISOString(),
      updatedAt: new Date(2026, 1, 1).toISOString(),
      products: Array.from({ length: 3 }, (_, i) => ({
        id: `APRD-${i + 11}`,
        siteId: "ASITE-003",
        name: ["Sérum visage", "Crème hydratante", "Kit maquillage"][i],
        image: `https://images.unsplash.com/photo-${1550000000000 + i * 100000000}?w=400`,
        description: "Produit beauté sélectionné pour notre catalogue d'affiliation.",
        price: 8000 + (i * 3000),
        externalLink: `https://example.com/product-${i + 10}`,
        commissionType: "percentage" as const,
        commissionValue: 15,
        status: "actif" as const,
        order: i,
        createdAt: new Date(2026, 1, 1).toISOString(),
        updatedAt: new Date(2026, 1, 1).toISOString(),
      })),
    },
  ],
  affiliateSiteAccess: [
    {
      id: "AACC-001",
      siteId: "ASITE-001",
      affiliateId: "AFF-001",
      affiliateName: "Affilié Démo",
      status: "active",
      accessDate: new Date(2026, 1, 1).toISOString(),
      expiryDate: new Date(2026, 6, 1).toISOString(),
      paymentReference: "TRX-001",
      paymentAmount: 5000,
      paymentDate: new Date(2026, 1, 1).toISOString(),
      createdAt: new Date(2026, 1, 1).toISOString(),
    },
    {
      id: "AACC-002",
      siteId: "ASITE-003",
      affiliateId: "AFF-001",
      affiliateName: "Affilié Démo",
      status: "active",
      accessDate: new Date(2026, 1, 5).toISOString(),
      createdAt: new Date(2026, 1, 5).toISOString(),
    },
  ],
  affiliateLinks: Array.from({ length: 8 }, (_, i) => ({
    id: `ALINK-${i + 1}`,
    affiliateId: "AFF-001",
    affiliateName: "Affilié Démo",
    siteId: i < 3 ? "ASITE-001" : i < 6 ? "ASITE-002" : "ASITE-003",
    siteName: i < 3 ? "Nexora Fashion" : i < 6 ? "Nexora Electronics" : "Nexora Beauty",
    productId: `APRD-${i + 1}`,
    productName: ["Robe été élégante", "Sac à main cuir", "Chaussures talons", "Smartphone dernière génération", "Écouteurs Bluetooth", "Tablette tactile", "Sérum visage", "Crème hydratante"][i],
    link: `nexora.demo/ref/AFF001/APRD${i + 1}`,
    status: "actif" as const,
    clicks: Math.floor(Math.random() * 500),
    conversions: Math.floor(Math.random() * 50),
    commissionEarned: Math.floor(Math.random() * 50000),
    createdAt: new Date(2026, 1, 1 + i).toISOString(),
  })),
  affiliateClicks: [],
  affiliateConversions: [],
  affiliateCommissions: Array.from({ length: 5 }, (_, i) => ({
    id: `ACOM-${i + 1}`,
    affiliateId: "AFF-001",
    affiliateName: "Affilié Démo",
    siteId: "ASITE-001",
    siteName: "Nexora Fashion",
    productId: `APRD-${i + 1}`,
    productName: ["Robe été élégante", "Sac à main cuir", "Chaussures talons", "Accessoires mode", "Montre tendance"][i],
    amount: 15000 + (i * 5000),
    status: "disponible" as const,
    period: "2026-01",
    createdAt: new Date(2026, 1, 1 + i).toISOString(),
  })),
  affiliateAccessPayments: [
    {
      id: "APAY-001",
      siteId: "ASITE-001",
      siteName: "Nexora Fashion",
      affiliateId: "AFF-001",
      affiliateName: "Affilié Démo",
      amount: 5000,
      method: "mobile_money" as const,
      status: "confirme" as const,
      reference: "TRX-001",
      initiatedAt: new Date(2026, 1, 1).toISOString(),
      confirmedAt: new Date(2026, 1, 1).toISOString(),
    },
  ],
  messages: [
    // Conversation 1: Client → Vendeur (commande)
    {
      id: "MSG-1001",
      conversationId: "CONV-1",
      senderId: "USR-4",
      senderName: "Client Démo",
      senderRole: "client",
      receiverId: "USR-3",
      receiverName: "Vendeur Démo",
      receiverRole: "vendeur",
      content: "Bonjour, je souhaite commander la Montre connectée Active Pro. Est-elle disponible ?",
      type: "order_request",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 20, 10, 30).toISOString(),
      readAt: new Date(2026, 11, 20, 10, 35).toISOString(),
    },
    // Vendeur → Client (réponse)
    {
      id: "MSG-1002",
      conversationId: "CONV-1",
      senderId: "USR-3",
      senderName: "Vendeur Démo",
      senderRole: "vendeur",
      receiverId: "USR-4",
      receiverName: "Client Démo",
      receiverRole: "client",
      content: "Bonjour ! Oui, la montre est disponible. Votre commande a été confirmée. Nous traitons votre demande auprès du fournisseur.",
      type: "order_confirmation",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 20, 10, 35).toISOString(),
      readAt: new Date(2026, 11, 20, 10, 40).toISOString(),
    },
    // Conversation 2: Vendeur → Fournisseur (commande fournisseur)
    {
      id: "MSG-1003",
      conversationId: "CONV-2",
      senderId: "USR-3",
      senderName: "Vendeur Démo",
      senderRole: "vendeur",
      receiverId: "USR-2",
      receiverName: "Fournisseur Démo",
      receiverRole: "fournisseur",
      content: "Bonjour, nouvelle commande à traiter pour le client : 1x Montre connectée Active Pro (PRD-001). Veuillez préparer les produits.",
      type: "order_request",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 20, 10, 40).toISOString(),
      readAt: new Date(2026, 11, 20, 11, 0).toISOString(),
    },
    // Fournisseur → Vendeur (confirmation)
    {
      id: "MSG-1004",
      conversationId: "CONV-2",
      senderId: "USR-2",
      senderName: "Fournisseur Démo",
      senderRole: "fournisseur",
      receiverId: "USR-3",
      receiverName: "Vendeur Démo",
      receiverRole: "vendeur",
      content: "Commande reçue et en préparation. Le colis sera prêt demain.",
      type: "text",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 20, 11, 0).toISOString(),
      readAt: new Date(2026, 11, 20, 11, 5).toISOString(),
    },
    // Conversation 3: Vendeur → Livreur (demande livraison)
    {
      id: "MSG-1005",
      conversationId: "CONV-3",
      senderId: "USR-3",
      senderName: "Vendeur Démo",
      senderRole: "vendeur",
      receiverId: "USR-5",
      receiverName: "Livreur Démo",
      receiverRole: "livreur",
      content: "Bonjour, le colis pour la commande NX-2026001 est prêt. Pouvez-vous l'accepter pour la livraison ?",
      type: "delivery_request",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 21, 9, 0).toISOString(),
      readAt: new Date(2026, 11, 21, 9, 15).toISOString(),
    },
    // Livreur → Vendeur (acceptation)
    {
      id: "MSG-1006",
      conversationId: "CONV-3",
      senderId: "USR-5",
      senderName: "Livreur Démo",
      senderRole: "livreur",
      receiverId: "USR-3",
      receiverName: "Vendeur Démo",
      receiverRole: "vendeur",
      content: "Mission acceptée. Je viens récupérer le colis.",
      type: "text",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 21, 9, 15).toISOString(),
      readAt: new Date(2026, 11, 21, 9, 20).toISOString(),
    },
    // Conversation 4: Livreur → Client (notification arrivée)
    {
      id: "MSG-1007",
      conversationId: "CONV-4",
      senderId: "USR-5",
      senderName: "Livreur Démo",
      senderRole: "livreur",
      receiverId: "USR-4",
      receiverName: "Client Démo",
      receiverRole: "client",
      content: "Bonjour, je suis livreur pour votre commande NX-2026001. Je suis arrivé à votre adresse. Le colis est prêt pour la récupération.",
      type: "delivery_confirmation",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 21, 14, 0).toISOString(),
      readAt: new Date(2026, 11, 21, 14, 5).toISOString(),
    },
    // Livreur → Client (demande localisation)
    {
      id: "MSG-1008",
      conversationId: "CONV-4",
      senderId: "USR-5",
      senderName: "Livreur Démo",
      senderRole: "livreur",
      receiverId: "USR-4",
      receiverName: "Client Démo",
      receiverRole: "client",
      content: "Veuillez me donner votre localisation exacte pour la livraison.",
      type: "location_request",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 21, 14, 5).toISOString(),
      readAt: new Date(2026, 11, 21, 14, 10).toISOString(),
    },
    // Client → Livreur (localisation)
    {
      id: "MSG-1009",
      conversationId: "CONV-4",
      senderId: "USR-4",
      senderName: "Client Démo",
      senderRole: "client",
      receiverId: "USR-5",
      receiverName: "Livreur Démo",
      receiverRole: "livreur",
      content: "Je suis au quartier Cadjèhoun, près du marché. Maison bleue avec portail blanc.",
      type: "location_request",
      status: "read",
      orderId: "NX-2026001",
      location: { lat: 6.4934, lng: 2.6173, address: "Quartier Cadjèhoun, Cotonou - Maison bleue près du marché" },
      createdAt: new Date(2026, 11, 21, 14, 10).toISOString(),
      readAt: new Date(2026, 11, 21, 14, 15).toISOString(),
    },
    // Livreur → Client (confirmation)
    {
      id: "MSG-1010",
      conversationId: "CONV-4",
      senderId: "USR-5",
      senderName: "Livreur Démo",
      senderRole: "livreur",
      receiverId: "USR-4",
      receiverName: "Client Démo",
      receiverRole: "client",
      content: "Merci ! J'arrive dans 2 minutes.",
      type: "text",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 21, 14, 15).toISOString(),
      readAt: new Date(2026, 11, 21, 14, 20).toISOString(),
    },
    // Client → Livreur (récupération)
    {
      id: "MSG-1011",
      conversationId: "CONV-4",
      senderId: "USR-4",
      senderName: "Client Démo",
      senderRole: "client",
      receiverId: "USR-5",
      receiverName: "Livreur Démo",
      receiverRole: "livreur",
      content: "J'arrive ! Je viens chercher le colis.",
      type: "text",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 21, 14, 20).toISOString(),
      readAt: new Date(2026, 11, 21, 14, 25).toISOString(),
    },
    // Livreur → Client (livraison terminée)
    {
      id: "MSG-1012",
      conversationId: "CONV-4",
      senderId: "USR-5",
      senderName: "Livreur Démo",
      senderRole: "livreur",
      receiverId: "USR-4",
      receiverName: "Client Démo",
      receiverRole: "client",
      content: "Livraison terminée avec succès. Merci pour votre confiance !",
      type: "delivery_confirmation",
      status: "read",
      orderId: "NX-2026001",
      createdAt: new Date(2026, 11, 21, 14, 25).toISOString(),
      readAt: new Date(2026, 11, 21, 14, 30).toISOString(),
    },
  ],
  conversations: [
    {
      id: "CONV-1",
      participants: [
        { id: "USR-4", name: "Client Démo", role: "client" },
        { id: "USR-3", name: "Vendeur Démo", role: "vendeur" },
      ],
      orderId: "NX-2026001",
      lastMessage: {
        id: "MSG-1002",
        conversationId: "CONV-1",
        senderId: "USR-3",
        senderName: "Vendeur Démo",
        senderRole: "vendeur",
        receiverId: "USR-4",
        receiverName: "Client Démo",
        receiverRole: "client",
        content: "Bonjour ! Oui, la montre est disponible. Votre commande a été confirmée. Nous traitons votre demande auprès du fournisseur.",
        type: "order_confirmation",
        status: "read",
        orderId: "NX-2026001",
        createdAt: new Date(2026, 11, 20, 10, 35).toISOString(),
        readAt: new Date(2026, 11, 20, 10, 40).toISOString(),
      },
      unreadCount: 0,
      createdAt: new Date(2026, 11, 20, 10, 30).toISOString(),
      updatedAt: new Date(2026, 11, 20, 10, 40).toISOString(),
    },
    {
      id: "CONV-2",
      participants: [
        { id: "USR-3", name: "Vendeur Démo", role: "vendeur" },
        { id: "USR-2", name: "Fournisseur Démo", role: "fournisseur" },
      ],
      orderId: "NX-2026001",
      lastMessage: {
        id: "MSG-1004",
        conversationId: "CONV-2",
        senderId: "USR-2",
        senderName: "Fournisseur Démo",
        senderRole: "fournisseur",
        receiverId: "USR-3",
        receiverName: "Vendeur Démo",
        receiverRole: "vendeur",
        content: "Commande reçue et en préparation. Le colis sera prêt demain.",
        type: "text",
        status: "read",
        orderId: "NX-2026001",
        createdAt: new Date(2026, 11, 20, 11, 0).toISOString(),
        readAt: new Date(2026, 11, 20, 11, 5).toISOString(),
      },
      unreadCount: 0,
      createdAt: new Date(2026, 11, 20, 10, 40).toISOString(),
      updatedAt: new Date(2026, 11, 20, 11, 5).toISOString(),
    },
    {
      id: "CONV-3",
      participants: [
        { id: "USR-3", name: "Vendeur Démo", role: "vendeur" },
        { id: "USR-5", name: "Livreur Démo", role: "livreur" },
      ],
      orderId: "NX-2026001",
      lastMessage: {
        id: "MSG-1006",
        conversationId: "CONV-3",
        senderId: "USR-5",
        senderName: "Livreur Démo",
        senderRole: "livreur",
        receiverId: "USR-3",
        receiverName: "Vendeur Démo",
        receiverRole: "vendeur",
        content: "Mission acceptée. Je viens récupérer le colis.",
        type: "text",
        status: "read",
        orderId: "NX-2026001",
        createdAt: new Date(2026, 11, 21, 9, 15).toISOString(),
        readAt: new Date(2026, 11, 21, 9, 20).toISOString(),
      },
      unreadCount: 0,
      createdAt: new Date(2026, 11, 21, 9, 0).toISOString(),
      updatedAt: new Date(2026, 11, 21, 9, 20).toISOString(),
    },
    {
      id: "CONV-4",
      participants: [
        { id: "USR-5", name: "Livreur Démo", role: "livreur" },
        { id: "USR-4", name: "Client Démo", role: "client" },
      ],
      orderId: "NX-2026001",
      lastMessage: {
        id: "MSG-1012",
        conversationId: "CONV-4",
        senderId: "USR-5",
        senderName: "Livreur Démo",
        senderRole: "livreur",
        receiverId: "USR-4",
        receiverName: "Client Démo",
        receiverRole: "client",
        content: "Livraison terminée avec succès. Merci pour votre confiance !",
        type: "delivery_confirmation",
        status: "read",
        orderId: "NX-2026001",
        createdAt: new Date(2026, 11, 21, 14, 25).toISOString(),
        readAt: new Date(2026, 11, 21, 14, 30).toISOString(),
      },
      unreadCount: 0,
      createdAt: new Date(2026, 11, 21, 14, 0).toISOString(),
      updatedAt: new Date(2026, 11, 21, 14, 30).toISOString(),
    },
  ],
  shops: [
    {
      id: "SHOP-001",
      sellerId: "VEN-002",
      name: "Nexora Store",
      slug: "nexora-store",
      description: "Votre destination pour les produits électroniques et gadgets de qualité. Nous sélectionnons les meilleurs fournisseurs pour vous offrir une expérience d'achat exceptionnelle.",
      logo: undefined,
      banner: undefined,
      contactEmail: "contact@nexorastore.demo",
      contactPhone: "+229 01 00 00 00",
      address: "Zone commerciale, Cotonou",
      city: "Cotonou",
      socialLinks: {
        facebook: "https://facebook.com/nexorastore",
        instagram: "https://instagram.com/nexorastore",
      },
      theme: {
        primaryColor: "#2563eb",
        accentColor: "#13b8a6",
      },
      createdAt: new Date(2026, 0, 1).toISOString(),
      updatedAt: new Date(2026, 0, 1).toISOString(),
      active: true,
    },
  ],
};
export function readState(): State {
  if (typeof window === "undefined")
    return JSON.parse(JSON.stringify(initialState));
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : {};

    const hasAffiliateData = parsed.affiliateSites !== undefined &&
                           parsed.affiliateSiteAccess !== undefined &&
                           parsed.affiliateLinks !== undefined;

    if (!hasAffiliateData) {
      localStorage.removeItem(KEY);
      return JSON.parse(JSON.stringify(initialState));
    }

    return {
      ...JSON.parse(JSON.stringify(initialState)),
      ...parsed,
      importedProducts: parsed.importedProducts || [],
      affiliateSites: parsed.affiliateSites || [],
      affiliateSiteAccess: parsed.affiliateSiteAccess || [],
      affiliateLinks: parsed.affiliateLinks || [],
      affiliateClicks: parsed.affiliateClicks || [],
      affiliateConversions: parsed.affiliateConversions || [],
      affiliateCommissions: parsed.affiliateCommissions || [],
      affiliateAccessPayments: parsed.affiliateAccessPayments || [],
      messages: parsed.messages || [],
      conversations: parsed.conversations || [],
    };
  } catch {
    return initialState;
  }
}
export function writeState(s: State) {
  localStorage.setItem(KEY, JSON.stringify(s));
}
export function login(
  email: string,
  password: string,
): { ok: boolean; message: string; role?: Role } {
  const s = readState();
  const user = s.users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );
  if (!user || password !== "Nexora123!")
    return {
      ok: false,
      message: "Identifiants incorrects. Utilisez un compte de démonstration.",
    };
  s.session = user;
  writeState(s);
  return { ok: true, message: "Connexion réussie", role: user.role as Role };
}
export function currentSession() {
  return readState().session;
}
export function routeFor(role: Role) {
  return roles[role]?.dashboard || "/";
}
export function addImportedProduct(
  productId: string,
  supplierId: string,
  supplierName: string,
  supplierCost: number,
  sellerPrice: number,
  customTitle?: string,
  customDescription?: string,
  visible: boolean = true,
): boolean {
  const s = readState();
  const existing = s.importedProducts.find((ip) => ip.productId === productId);
  if (existing) return false;
  const seller = s.users.find((u) => u.role === "vendeur");
  s.importedProducts.push({
    productId,
    supplierId,
    supplierName,
    supplierCost,
    sellerPrice,
    sellerName: seller?.name || "Vendeur",
    customTitle,
    customDescription,
    visible,
    importedAt: new Date().toISOString(),
    syncStatus: "synced",
  });
  writeState(s);
  return true;
}
export function updateImportedProductPrice(
  productId: string,
  newPrice: number,
): boolean {
  const s = readState();
  const imported = s.importedProducts.find((ip) => ip.productId === productId);
  if (!imported) return false;
  if (newPrice < imported.supplierCost) return false;
  imported.sellerPrice = newPrice;
  writeState(s);
  return true;
}
export function getImportedProduct(productId: string): ImportedProduct | undefined {
  const s = readState();
  return s.importedProducts.find((ip) => ip.productId === productId);
}
export function isProductImported(productId: string): boolean {
  const s = readState();
  return s.importedProducts.some((ip) => ip.productId === productId);
}
export function updateOrderStatus(
  orderId: string,
  newStatus: OrderStatus,
  author: string,
  authorRole: Role,
  notes?: string
): boolean {
  const s = readState();
  const order = s.orders.find((o) => o.id === orderId);
  if (!order) return false;
  order.status = newStatus;
  order.updatedAt = new Date().toISOString();
  order.events.push({
    id: `EVT-${Date.now()}`,
    status: newStatus,
    date: new Date().toISOString(),
    author,
    authorRole,
    notes,
  });
  writeState(s);
  return true;
}
export function getOrdersBySeller(sellerId: string): Order[] {
  const s = readState();
  return s.orders.filter((o) => o.sellerId === sellerId);
}
export function getOrderStats(sellerId: string) {
  const orders = getOrdersBySeller(sellerId);
  return {
    total: orders.length,
    nouvelles: orders.filter((o) => o.status === "nouvelle").length,
    en_attente_confirmation: orders.filter(
      (o) => o.status === "en_attente_confirmation"
    ).length,
    confirmees: orders.filter((o) => o.status === "confirmee").length,
    en_preparation: orders.filter((o) => o.status === "en_preparation").length,
    expediees: orders.filter((o) => o.status === "expediee").length,
    en_livraison: orders.filter((o) => o.status === "en_livraison").length,
    livrees: orders.filter((o) => o.status === "livree").length,
    annulees: orders.filter((o) => o.status === "annulee").length,
  };
}
export function getShopBySeller(sellerId: string): Shop | undefined {
  const s = readState();
  return s.shops.find((shop) => shop.sellerId === sellerId);
}
export function updateShop(shopId: string, updates: Partial<Shop>): boolean {
  const s = readState();
  const shopIndex = s.shops.findIndex((shop) => shop.id === shopId);
  if (shopIndex === -1) return false;
  s.shops[shopIndex] = {
    ...s.shops[shopIndex],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  writeState(s);
  return true;
}
