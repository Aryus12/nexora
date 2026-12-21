export type Role =
  "admin" | "fournisseur" | "vendeur" | "client" | "livreur" | "affilie";
export type OrderStatus =
  | "nouvelle"
  | "en_attente_confirmation"
  | "confirmee"
  | "en_attente_paiement_fournisseur"
  | "transmise_fournisseur"
  | "en_preparation"
  | "expediee"
  | "en_livraison"
  | "livree"
  | "annulee";
export type EscrowStatus =
  | "fonds_bloques"
  | "eligible_distribution"
  | "en_cours_distribution"
  | "partiellement_distribue"
  | "totalement_distribue"
  | "en_litige"
  | "rembourse_en_cours"
  | "rembourse";
export type DistributionStatus =
  | "en_attente"
  | "en_cours"
  | "termine"
  | "echoue"
  | "annule";
export type PayoutMethod =
  | "virement_bancaire"
  | "mobile_money"
  | "wave"
  | "moov_money"
  | "orange_money"
  | "flooz";
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  supplier: string;
  shop: string;
  emoji: string;
  rating: number;
  stock: number;
  description?: string;
  images?: string[];
  specs?: Record<string, string>;
  deliveryOptions?: string[];
  supplierId?: string;
  publishedDate?: string;
}
export interface OrderItem {
  productId: string;
  productName: string;
  productImage?: string;
  category: string;
  quantity: number;
  sellerPrice: number;
  supplierCost: number;
  supplierId: string;
  supplierName: string;
}
export interface DeliveryAddress {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  instructions?: string;
}
export interface OrderEvent {
  id: string;
  status: OrderStatus;
  date: string;
  author: string;
  authorRole: Role;
  notes?: string;
}
export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  sellerId: string;
  sellerName: string;
  items: OrderItem[];
  deliveryAddress: DeliveryAddress;
  totalAmount: number;
  totalCost: number;
  deliveryFee: number;
  margin: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  paymentStatus: "en_attente" | "payee" | "rembourse";
  paymentDate?: string;
  events: OrderEvent[];
  supplierNotified: boolean;
  trackingNumber?: string;
  escrowStatus?: EscrowStatus;
  deliveryConfirmed?: boolean;
  deliveryConfirmedDate?: string;
  disputeId?: string;
}
export interface EscrowAccount {
  orderId: string;
  customerId: string;
  customerName: string;
  sellerId: string;
  sellerName: string;
  supplierId: string;
  supplierName: string;
  deliveryDriverId?: string;
  deliveryDriverName?: string;
  totalAmount: number;
  supplierAmount: number;
  sellerAmount: number;
  deliveryDriverAmount?: number;
  nexoraCommission: number;
  deliveryFee: number;
  status: EscrowStatus;
  blockedDate: string;
  eligibleDate?: string;
  releaseDate?: string;
  disputeId?: string;
  notes?: string;
}
export interface Distribution {
  id: string;
  orderId: string;
  beneficiaryId: string;
  beneficiaryName: string;
  beneficiaryType: "fournisseur" | "vendeur" | "livreur";
  amount: number;
  method: PayoutMethod;
  accountDetails: string;
  status: DistributionStatus;
  reference?: string;
  initiatedBy: string;
  initiatedAt: string;
  completedAt?: string;
  failedReason?: string;
  proofUrl?: string;
}
export interface DistributionRequest {
  orderId: string;
  beneficiaryType: "fournisseur" | "vendeur" | "livreur";
  amount: number;
  method: PayoutMethod;
  accountDetails: string;
  initiatedBy: string;
}
export interface Dispute {
  id: string;
  orderId: string;
  orderAmount: number;
  customerId: string;
  customerName: string;
  reason: string;
  description: string;
  status: "ouvert" | "en_investigation" | "resolu" | "rejete" | "ferme";
  createdAt: string;
  resolvedAt?: string;
  resolution?: string;
  refundAmount?: number;
  refundStatus?: "en_attente" | "traite" | "rejete";
  adminId?: string;
  evidence?: string[];
}
export interface FinancialSummary {
  totalReceived: number;
  totalBlocked: number;
  totalAvailable: number;
  totalPaidToSuppliers: number;
  totalPaidToSellers: number;
  totalPaidToDeliveryDrivers: number;
  totalNexoraCommission: number;
  pendingDistributions: number;
  completedDistributions: number;
  partialDistributions: number;
  disputedOrders: number;
}
export interface PayoutBalance {
  beneficiaryId: string;
  beneficiaryName: string;
  beneficiaryType: "fournisseur" | "vendeur" | "livreur";
  totalDue: number;
  totalPaid: number;
  remainingBalance: number;
  paymentMethod: PayoutMethod;
  accountDetails: string;
  lastPaymentDate?: string;
}
export interface Shop {
  id: string;
  sellerId: string;
  name: string;
  slug: string;
  description: string;
  logo?: string;
  banner?: string;
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
  city?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
  theme?: {
    primaryColor?: string;
    accentColor?: string;
  };
  createdAt: string;
  updatedAt: string;
  active: boolean;
}
export const roles: Record<
  Role,
  { label: string; dashboard: string; description: string }
> = {
  admin: {
    label: "Administrateur",
    dashboard: "/admin/dashboard",
    description: "Pilotez l’ensemble de la plateforme.",
  },
  fournisseur: {
    label: "Fournisseur",
    dashboard: "/fournisseur/dashboard",
    description: "Gérez vos produits, commandes et expéditions.",
  },
  vendeur: {
    label: "Vendeur",
    dashboard: "/vendeur/dashboard",
    description: "Développez votre boutique et vos ventes.",
  },
  client: {
    label: "Client",
    dashboard: "/client/dashboard",
    description: "Découvrez, commandez et suivez vos achats.",
  },
  livreur: {
    label: "Livreur",
    dashboard: "/livreur/dashboard",
    description: "Organisez vos missions et vos livraisons.",
  },
  affilie: {
    label: "Affilié",
    dashboard: "/affilie/dashboard",
    description: "Développez vos revenus grâce aux sites partenaires.",
  },
};
const baseProducts: Product[] = [
  {
    id: "PRD-001",
    name: "Montre connectée Active Pro",
    category: "Électronique",
    price: 28900,
    cost: 18500,
    supplier: "Global Tech Supply",
    supplierId: "FOU-001",
    shop: "Nexora Store",
    emoji: "⌚",
    rating: 4.8,
    stock: 120,
    description:
      "Montre connectée avec écran tactile AMOLED, suivi de santé intégré, GPS et autonomie de 7 jours. Compatible iOS et Android.",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600",
    ],
    specs: {
      Écran: "1.4 pouces AMOLED",
      Étanchéité: "IP68",
      Autonomie: "7 jours",
      Connectivité: "Bluetooth 5.0",
    },
    deliveryOptions: [
      "Livraison standard (3-5 jours)",
      "Livraison express (24h)",
      "Retrait en magasin",
    ],
  },
  {
    id: "PRD-002",
    name: "Sac urbain Essential",
    category: "Mode",
    price: 18500,
    cost: 10500,
    supplier: "Moda Distribution",
    supplierId: "FOU-002",
    shop: "Urban Market",
    emoji: "◩",
    rating: 4.7,
    stock: 84,
    description:
      "Sac à dos urbain avec compartiment ordinateur 15 pouces, poches organisées et tissu résistant à l'eau. Design minimaliste et confortable.",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    ],
    specs: {
      Capacité: "20 litres",
      Matériau: "Polyester résistant",
      Compartiment: 'Ordinateur 15"',
      Couleur: "Noir",
    },
    deliveryOptions: [
      "Livraison standard (3-5 jours)",
      "Livraison express (24h)",
    ],
  },
  {
    id: "PRD-003",
    name: "Écouteurs sans fil AirBeat",
    category: "Électronique",
    price: 14500,
    cost: 8200,
    supplier: "Global Tech Supply",
    supplierId: "FOU-001",
    shop: "Nexora Store",
    emoji: "◉",
    rating: 4.6,
    stock: 210,
    description:
      "Écouteurs Bluetooth avec réduction de bruit active, autonomie 30 heures et étui de chargement. Son haute fidélité et confort optimal.",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600",
    ],
    specs: {
      Type: "Intra-auriculaires",
      Autonomie: "30h avec étui",
      ANC: "Oui",
      Résistance: "IPX4",
    },
    deliveryOptions: [
      "Livraison standard (3-5 jours)",
      "Livraison express (24h)",
    ],
  },
  {
    id: "PRD-004",
    name: "Lampe design Studio",
    category: "Maison",
    price: 22000,
    cost: 13000,
    supplier: "Home&Co",
    supplierId: "FOU-003",
    shop: "Maison Élégante",
    emoji: "◐",
    rating: 4.9,
    stock: 45,
    description:
      "Lampe de bureau LED avec variateur d'intensité, design épuré et bras articulé. Idéale pour le travail et la lecture.",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600",
    ],
    specs: {
      Type: "LED",
      Puissance: "12W",
      Variateur: "Oui",
      Couleur: "Blanc chaud",
    },
    deliveryOptions: ["Livraison standard (3-5 jours)", "Retrait en magasin"],
  },
  {
    id: "PRD-005",
    name: "Sneakers Street One",
    category: "Mode",
    price: 32000,
    cost: 21000,
    supplier: "Moda Distribution",
    supplierId: "FOU-002",
    shop: "Urban Market",
    emoji: "◫",
    rating: 4.5,
    stock: 63,
    description:
      "Baskets urbaines avec semelle amortissante, mesh respirant et style contemporain. Confortable pour la ville et le sport.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600",
    ],
    specs: {
      Pointure: "36-46",
      Matériau: "Mesh et cuir",
      Semelle: "Amortissante",
      Style: "Streetwear",
    },
    deliveryOptions: [
      "Livraison standard (3-5 jours)",
      "Livraison express (24h)",
    ],
  },
  {
    id: "PRD-006",
    name: "Soin visage Hydra",
    category: "Beauté",
    price: 12500,
    cost: 6500,
    supplier: "Beauty Lab",
    supplierId: "FOU-004",
    shop: "Nexora Beauty",
    emoji: "✧",
    rating: 4.8,
    stock: 95,
    description:
      "Sérum hydratant visage à l'acide hyaluronique, convient à tous les types de peau. Formule naturelle et sans parabènes.",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600",
      "https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=600",
    ],
    specs: {
      Contenance: "30 ml",
      Type: "Sérum",
      Ingrédients: "Acide hyaluronique",
      "Type de peau": "Tous",
    },
    deliveryOptions: ["Livraison standard (3-5 jours)"],
  },
  {
    id: "PRD-007",
    name: "Clavier mécanique compact",
    category: "Électronique",
    price: 27500,
    cost: 17000,
    supplier: "Global Tech Supply",
    supplierId: "FOU-001",
    shop: "Digital Corner",
    emoji: "⌨",
    rating: 4.7,
    stock: 38,
    description:
      "Clavier mécanique 60% avec switches Cherry MX, rétroéclairage RGB et connexion USB-C. Design compact et tactile précis.",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b91add1?w=600",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600",
    ],
    specs: {
      Layout: "60%",
      Switches: "Cherry MX Red",
      Rétroéclairage: "RGB",
      Connexion: "USB-C",
    },
    deliveryOptions: [
      "Livraison standard (3-5 jours)",
      "Livraison express (24h)",
    ],
  },
  {
    id: "PRD-008",
    name: "Diffuseur aromatique",
    category: "Maison",
    price: 16500,
    cost: 9000,
    supplier: "Home&Co",
    supplierId: "FOU-003",
    shop: "Maison Élégante",
    emoji: "♧",
    rating: 4.6,
    stock: 70,
    description:
      "Diffuseur d'huiles essentielles avec LED, programmation horaire et réservoir 300ml. Crée une ambiance relaxante dans votre intérieur.",
    images: [
      "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
    ],
    specs: {
      Capacité: "300 ml",
      Fonctions: "LED, Minuterie",
      Technologie: "Ultrasons",
      Alimentation: "USB",
    },
    deliveryOptions: ["Livraison standard (3-5 jours)", "Retrait en magasin"],
  },
];
export const products: Product[] = [
  ...baseProducts,
  ...Array.from({ length: 42 }, (_, i) => {
    const base = baseProducts[i % baseProducts.length];
    const firstImage = base.images?.[0];
    return {
      ...base,
      id: `PRD-${String(i + 9).padStart(3, "0")}`,
      name: `${["Accessoire premium", "Équipement essentiel", "Collection confort", "Solution pratique", "Produit signature"][i % 5]} ${i + 1}`,
      price: 9000 + ((i * 1375) % 42000),
      cost: 5500 + ((i * 875) % 26000),
      supplier: [
        "Global Tech Supply",
        "Moda Distribution",
        "Home&Co",
        "Beauty Lab",
        "Digital Source",
      ][i % 5],
      supplierId: `FOU-${(i % 5) + 1}`,
      shop: [
        "Nexora Store",
        "Urban Market",
        "Maison Élégante",
        "Nexora Beauty",
        "Digital Corner",
        "Style Avenue",
        "Tech Avenue",
        "Home Selection",
        "Essentiel Shop",
        "Daily Goods",
      ][i % 10],
      stock: 20 + ((i * 7) % 150),
      description:
        "Produit de qualité supérieure, idéal pour vos besoins quotidiens.",
      images: firstImage ? [firstImage] : [],
      specs: base.specs,
      deliveryOptions: ["Livraison standard (3-5 jours)"],
      publishedDate: new Date(2026, 10, 1 + i).toLocaleDateString("fr-FR"),
    };
  }),
];
export const demoUsers = [
  ["admin@nexora.demo", "Administrateur", "admin"],
  ["fournisseur@nexora.demo", "Fournisseur Démo", "fournisseur"],
  ["vendeur@nexora.demo", "Vendeur Démo", "vendeur"],
  ["client@nexora.demo", "Client Démo", "client"],
  ["livreur@nexora.demo", "Livreur Démo", "livreur"],
  ["affilie@nexora.demo", "Affilié Démo", "affilie"],
] as const;
export const sites = [
  {
    id: "SITE-01",
    name: "Nexora Fashion",
    category: "Mode",
    products: 86,
    fee: 5000,
    commission: 12,
    description: "Mode, accessoires et tendances du quotidien.",
    color: "#e9efff",
    mark: "NF",
  },
  {
    id: "SITE-02",
    name: "Nexora Electronics",
    category: "Électronique",
    products: 124,
    fee: 7500,
    commission: 10,
    description: "Équipements connectés, accessoires et high-tech.",
    color: "#e7f5f4",
    mark: "NE",
  },
  {
    id: "SITE-03",
    name: "Nexora Beauty",
    category: "Beauté",
    products: 64,
    fee: 4000,
    commission: 15,
    description: "Soins, beauté et bien-être.",
    color: "#fff0f2",
    mark: "NB",
  },
  {
    id: "SITE-04",
    name: "Nexora Home",
    category: "Maison",
    products: 72,
    fee: 4500,
    commission: 13,
    description: "Décoration, cuisine et équipement de la maison.",
    color: "#f5f0e8",
    mark: "NH",
  },
  {
    id: "SITE-05",
    name: "Nexora Digital",
    category: "Digital",
    products: 48,
    fee: 6000,
    commission: 20,
    description: "Ressources et solutions numériques.",
    color: "#eef0ff",
    mark: "ND",
  },
];
export const nav: Record<Role, { label: string; items: [string, string][] }> = {
  admin: {
    label: "Administration",
    items: [
      ["Vue d’ensemble", "dashboard"],
      ["Distribution des gains", "distribution-gains"],
      ["Affiliation", "affiliation"],
      ["Messages", "messages"],
      ["Utilisateurs", "utilisateurs"],
      ["Fournisseurs", "fournisseurs"],
      ["Vendeurs", "vendeurs"],
      ["Clients", "clients"],
      ["Livreurs", "livreurs"],
      ["Affiliés", "affilies"],
      ["Produits", "produits"],
      ["Commandes", "commandes"],
      ["Livraisons", "livraisons"],
      ["Transactions", "transactions"],
      ["Commissions", "commissions"],
      ["Signalements", "signalements"],
      ["Paramètres", "parametres"],
    ],
  },
  fournisseur: {
    label: "Espace fournisseur",
    items: [
      ["Vue d’ensemble", "dashboard"],
      ["Mes produits", "produits"],
      ["Commandes reçues", "commandes"],
      ["Messages", "messages"],
      ["Expéditions", "expeditions"],
      ["Paiements", "paiements"],
      ["Statistiques", "statistiques"],
      ["Mon profil", "profil"],
    ],
  },
  vendeur: {
    label: "Espace vendeur",
    items: [
      ["Vue d’ensemble", "dashboard"],
      ["Catalogue fournisseurs", "catalogue-fournisseurs"],
      ["Mes produits", "mes-produits"],
      ["Ma boutique", "ma-boutique"],
      ["Commandes", "commandes"],
      ["Messages", "messages"],
      ["Clients", "clients"],
      ["Finances", "finances"],
      ["Marketing", "marketing"],
      ["Paramètres", "parametres"],
    ],
  },
  client: {
    label: "Mon espace",
    items: [
      ["Vue d’ensemble", "dashboard"],
      ["Tous les produits", "produits"],
      ["Mes commandes", "commandes"],
      ["Messages", "messages"],
      ["Mes favoris", "favoris"],
      ["Sites", "sites"],
      ["Mes adresses", "adresses"],
      ["Paiements", "paiements"],
      ["Mon profil", "profil"],
    ],
  },
  livreur: {
    label: "Espace livreur",
    items: [
      ["Vue d’ensemble", "dashboard"],
      ["Missions disponibles", "missions"],
      ["Mes livraisons", "livraisons"],
      ["Messages", "messages"],
      ["Historique", "historique"],
      ["Mes revenus", "revenus"],
      ["Mon profil", "profil"],
    ],
  },
  affilie: {
    label: "Espace affilié",
    items: [
      ["Vue d’ensemble", "dashboard"],
      ["Découvrir les sites", "sites"],
      ["Mes sites", "mes-sites"],
      ["Commissions", "commissions"],
      ["Statistiques", "statistiques"],
      ["Paiements", "paiements"],
      ["Messages", "messages"],
    ],
  },
};
export type CommissionType = "percentage" | "fixed";
export type AffiliateSiteStatus = "brouillon" | "publie" | "desactive";
export type AffiliateAccessStatus = "en_attente" | "active" | "expire" | "annule";
export type AffiliateLinkStatus = "actif" | "desactive";
export interface AffiliateSiteProduct {
  id: string;
  siteId: string;
  name: string;
  image?: string;
  description?: string;
  price: number;
  externalLink?: string;
  commissionType: CommissionType;
  commissionValue: number;
  status: "actif" | "inactif";
  order: number;
  createdAt: string;
  updatedAt: string;
}
export interface AffiliateSite {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  coverImage?: string;
  logo?: string;
  accessType: "gratuit" | "payant";
  accessFee?: number;
  status: AffiliateSiteStatus;
  maxProducts: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  products: AffiliateSiteProduct[];
}
export interface AffiliateSiteAccess {
  id: string;
  siteId: string;
  affiliateId: string;
  affiliateName: string;
  status: AffiliateAccessStatus;
  accessDate?: string;
  expiryDate?: string;
  paymentReference?: string;
  paymentAmount?: number;
  paymentDate?: string;
  createdAt: string;
}
export interface AffiliateLink {
  id: string;
  affiliateId: string;
  affiliateName: string;
  siteId: string;
  siteName: string;
  productId: string;
  productName: string;
  link: string;
  status: AffiliateLinkStatus;
  clicks: number;
  conversions: number;
  commissionEarned: number;
  createdAt: string;
}
export interface AffiliateClick {
  id: string;
  linkId: string;
  affiliateId: string;
  productId: string;
  clickedAt: string;
  ipAddress?: string;
  userAgent?: string;
}
export interface AffiliateConversion {
  id: string;
  linkId: string;
  affiliateId: string;
  productId: string;
  orderId?: string;
  amount: number;
  commissionAmount: number;
  convertedAt: string;
  status: "pending" | "confirmed" | "rejected";
}
export interface AffiliateCommission {
  id: string;
  affiliateId: string;
  affiliateName: string;
  siteId: string;
  siteName: string;
  productId: string;
  productName: string;
  amount: number;
  status: "en_attente" | "disponible" | "payee";
  period: string;
}
export type MessageType = "text" | "order_request" | "order_confirmation" | "delivery_request" | "location_request" | "delivery_confirmation" | "system";
export type MessageStatus = "sent" | "delivered" | "read";
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: Role;
  receiverId: string;
  receiverName: string;
  receiverRole: Role;
  content: string;
  type: MessageType;
  status: MessageStatus;
  orderId?: string;
  location?: { lat: number; lng: number; address: string };
  createdAt: string;
  readAt?: string;
}
export interface Conversation {
  id: string;
  participants: {
    id: string;
    name: string;
    role: Role;
  }[];
  orderId?: string;
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}
export interface AffiliateAccessPayment {
  id: string;
  siteId: string;
  siteName: string;
  affiliateId: string;
  affiliateName: string;
  amount: number;
  method: PayoutMethod;
  status: "en_attente" | "confirme" | "echoue";
  reference?: string;
  initiatedAt: string;
  confirmedAt?: string;
}
export const MAX_PRODUCTS_PER_SITE = 100;
export const affiliateAdminNav: [string, string][] = [
  ["Vue générale", "vue-generale"],
  ["Sites d'affiliation", "sites"],
  ["Créer un site", "creer-site"],
  ["Gestion des produits", "produits"],
  ["Gestion des affiliés", "affilies"],
  ["Paiements d'accès", "paiements-acces"],
  ["Commissions", "commissions"],
  ["Statistiques", "statistiques"],
];
