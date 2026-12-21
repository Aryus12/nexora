"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  Search,
  Bell,
  LogOut,
  Plus,
  Download,
  MoreHorizontal,
  ArrowUpRight,
  Package,
  ShoppingBag,
  Users,
  Wallet,
  Truck,
  ChartNoAxesCombined,
  Store,
  Boxes,
  Settings,
  CheckCircle2,
  Clock3,
  Copy,
  ExternalLink,
  Filter,
  Eye,
  Edit3,
  Trash2,
  X,
  ArrowUpDown,
  MessageSquare,
} from "lucide-react";
import Brand from "./Brand";
import { nav, roles, Role, sites, products, Product, OrderStatus, AffiliateSite, AffiliateSiteStatus } from "@/lib/data";
import { useApp } from "./Providers";
import ProductCard from "./ProductCard";
import ProductDetailModal from "./ProductDetailModal";
import ImportProductModal from "./ImportProductModal";
import MesProduits from "./MesProduits";
import Commandes from "./Commandes";
import MaBoutique from "./MaBoutique";
import ShopSettings from "./ShopSettings";
import FournisseurProduits from "./FournisseurProduits";
import FournisseurProductForm from "./FournisseurProductForm";
import ClientDashboard from "./ClientDashboard";
import TousLesProduits from "./TousLesProduits";
import ClientCommandes from "./ClientCommandes";
import ClientFavoris from "./ClientFavoris";
import ClientPanier from "./ClientPanier";
import ClientAdresses from "./ClientAdresses";
import ClientPaiements from "./ClientPaiements";
import ClientNotifications from "./ClientNotifications";
import ClientProfil from "./ClientProfil";
import ClientSites from "./ClientSites";
import { addImportedProduct, isProductImported, getShopBySeller } from "@/lib/storage";
import EscrowDashboard from "./EscrowDashboard";
import OrdersToDistribute from "./OrdersToDistribute";
import DistributionDetailModal from "./DistributionDetailModal";
import DistributionHistory from "./DistributionHistory";
import DisputesRefunds from "./DisputesRefunds";
import DirectPayment from "./DirectPayment";
import Messaging from "./Messaging";
import {
  validateBeforeProcessingPayment,
  FinancialSecurityError,
  createFinancialAuditLog,
} from "@/lib/financialSecurity";
import AffiliateSiteBuilder from "./AffiliateSiteBuilder";
import AffiliateSitesManagement from "./AffiliateSitesManagement";
import AffiliateSitesCatalog from "./AffiliateSitesCatalog";
import MyAffiliateSites from "./MyAffiliateSites";
import { affiliateAdminNav } from "@/lib/data";
const icons: any = {
  dashboard: ChartNoAxesCombined,
  produits: Package,
  commandes: ShoppingBag,
  utilisateurs: Users,
  fournisseurs: Boxes,
  vendeurs: Store,
  clients: Users,
  livreurs: Truck,
  affilies: ChartNoAxesCombined,
  finances: Wallet,
  paiements: Wallet,
  missions: Truck,
  livraisons: Truck,
  sites: Store,
  mesSites: Store,
  "distribution-gains": Wallet,
  affiliation: Store,
  messages: MessageSquare,
};
const titles: Record<string, string> = {
  dashboard: "Vue d’ensemble",
  "catalogue-fournisseurs": "Catalogue fournisseurs",
  "mes-produits": "Mes produits",
  "ma-boutique": "Ma boutique",
  "sites-affiliation": "Sites d’affiliation",
  "mes-sites": "Mes sites",
  sites: "Découvrir les sites",
  statistiques: "Statistiques",
  parametres: "Paramètres",
  profil: "Mon profil",
  historique: "Historique",
  expeditions: "Expéditions",
  signalements: "Signalements",
  transactions: "Transactions",
  commissions: "Commissions",
  adresses: "Mes adresses",
  favoris: "Mes favoris",
  marketing: "Marketing",
  revenus: "Mes revenus",
  "distribution-gains": "Distribution des gains",
  messages: "Messages",
};
const statsByRole: any = {
  admin: [
    ["Utilisateurs", "1 284", "+12,4%"],
    ["Commandes", "2 480", "+8,2%"],
    ["Transactions", "18,6 M", "+14,1%"],
    ["Revenus plateforme", "2,4 M", "+9,8%"],
  ],
  fournisseur: [
    ["Produits publiés", "48", "+6 ce mois"],
    ["Commandes reçues", "126", "+12,8%"],
    ["En préparation", "18", "À traiter"],
    ["Revenus en attente", "845 000", "FCFA"],
  ],
  vendeur: [
    ["Chiffre d’affaires", "2 840 500", "+16,4%"],
    ["Commandes", "86", "+12,2%"],
    ["Produits actifs", "24", "+4 ce mois"],
    ["Bénéfice estimé", "684 200", "FCFA"],
  ],
  client: [
    ["Commandes totales", "12", "+2 ce mois"],
    ["En cours", "3", "À suivre"],
    ["Favoris", "8", "Produits"],
    ["Dépenses cumulées", "245 800", "FCFA"],
  ],
  livreur: [
    ["Missions disponibles", "8", "À proximité"],
    ["Livraisons en cours", "3", "À suivre"],
    ["Livrées ce mois", "42", "+11,2%"],
    ["Revenus", "186 500", "FCFA"],
  ],
  affilie: [
    ["Sites accessibles", "2", "Sur 5 sites"],
    ["Produits promus", "18", "+5 ce mois"],
    ["Clics", "2 840", "+18,5%"],
    ["Commissions", "126 500", "FCFA"],
  ],
};
const sampleRows: any = {
  utilisateurs: [
    ["USR-001", "Aminata K.", "aminata@demo.com", "Client", "Actif"],
    [
      "USR-002",
      "Global Tech Supply",
      "contact@globaltech.demo",
      "Fournisseur",
      "Actif",
    ],
    ["USR-003", "Urban Market", "urban@demo.com", "Vendeur", "Actif"],
    ["USR-004", "David T.", "david@demo.com", "Livreur", "En attente"],
  ],
  fournisseurs: [
    ["FOU-001", "Global Tech Supply", "Électronique", "Cotonou", "Vérifié"],
    ["FOU-002", "Moda Distribution", "Mode", "Porto-Novo", "Vérifié"],
    ["FOU-003", "Home&Co", "Maison", "Lomé", "En attente"],
  ],
  vendeurs: [
    ["VEN-001", "Nexora Store", "nexora-store", "24", "Actif"],
    ["VEN-002", "Urban Market", "urban-market", "18", "Actif"],
    ["VEN-003", "Maison Élégante", "maison-elegante", "12", "Actif"],
  ],
  commandes: [
    [
      "NX-2026118",
      "Montre connectée Active Pro",
      "Aminata K.",
      "28 900 FCFA",
      "En préparation",
    ],
    [
      "NX-2026117",
      "Sac urbain Essential",
      "Jean A.",
      "18 500 FCFA",
      "Confirmée",
    ],
    [
      "NX-2026116",
      "Lampe design Studio",
      "Mariam S.",
      "22 000 FCFA",
      "Expédiée",
    ],
    [
      "NX-2026115",
      "Écouteurs sans fil AirBeat",
      "David T.",
      "14 500 FCFA",
      "Livrée",
    ],
  ],
  transactions: [
    [
      "TRX-001",
      "Vente · NX-2026118",
      "28 900 FCFA",
      "Paiement confirmé",
      "30/11/2026",
    ],
    [
      "TRX-002",
      "Accès Nexora Beauty",
      "4 000 FCFA",
      "Paiement confirmé",
      "29/11/2026",
    ],
    ["TRX-003", "Retrait affilié", "18 500 FCFA", "En attente", "28/11/2026"],
  ],
  clients: [
    ["CL-001", "Aminata K.", "aminata@demo.com", "8 commandes", "Actif"],
    ["CL-002", "Jean A.", "jean@demo.com", "5 commandes", "Actif"],
    ["CL-003", "Mariam S.", "mariam@demo.com", "3 commandes", "Actif"],
  ],
  produits: [
    [
      "PRD-001",
      "Montre connectée Active Pro",
      "Électronique",
      "18 500 FCFA",
      "Publié",
    ],
    ["PRD-002", "Sac urbain Essential", "Mode", "10 500 FCFA", "Publié"],
    ["PRD-003", "Lampe design Studio", "Maison", "13 000 FCFA", "En attente"],
  ],
  missions: [
    [
      "MIS-001",
      "NX-2026117",
      "Entrepôt Global Tech → Cadjèhoun",
      "2,8 km",
      "Disponible",
    ],
    ["MIS-002", "NX-2026115", "Akpakpa → Fidjrossè", "6,2 km", "Disponible"],
  ],
  livraisons: [
    ["LIV-001", "NX-2026112", "Aminata K.", "En cours"],
    ["LIV-002", "NX-2026109", "Jean A.", "Livrée"],
  ],
  commissions: [
    ["COM-001", "Nexora Fashion", "4 200 FCFA", "Disponible"],
    ["COM-002", "Nexora Beauty", "1 800 FCFA", "En attente"],
  ],
};
export default function Workspace({
  role,
  section,
}: {
  role: Role;
  section: string;
}) {
  const { state, setState, toast, ready } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false),
    [query, setQuery] = useState(""),
    [modal, setModal] = useState(false),
    [formName, setFormName] = useState(""),
    [formPrice, setFormPrice] = useState(""),
    [formDetail, setFormDetail] = useState(""),
    [filter, setFilter] = useState("Tous"),
    [selectedProduct, setSelectedProduct] = useState<Product | null>(null),
    [detailModalOpen, setDetailModalOpen] = useState(false),
    [importModalOpen, setImportModalOpen] = useState(false),
    [productFormOpen, setProductFormOpen] = useState(false),
    [categoryFilter, setCategoryFilter] = useState("Toutes"),
    [supplierFilter, setSupplierFilter] = useState("Tous"),
    [priceRange, setPriceRange] = useState("Tous"),
    [sortBy, setSortBy] = useState("date"),
    [distributionSubSection, setDistributionSubSection] = useState("vue-generale"),
    [selectedEscrowOrder, setSelectedEscrowOrder] = useState<string | null>(null),
    [distributionModalOpen, setDistributionModalOpen] = useState(false),
    [affiliateSubSection, setAffiliateSubSection] = useState("vue-generale"),
    [siteBuilderOpen, setSiteBuilderOpen] = useState(false);
  const config = nav[role];
  const active = section === "dashboard" ? "dashboard" : section;
  const title =
    titles[section] ||
    config.items.find((x) => x[1] === section)?.[0] ||
    section.replaceAll("-", " ");
  const session = state.session;
  useEffect(() => {
    if (ready && !session) {
      router.replace("/auth/login");
    } else if (ready && session && session.role !== role) {
      router.replace(roles[session.role as Role].dashboard);
    }
  }, [ready, session, role, router]);
  const data = useMemo(() => {
    if (
      [
        "utilisateurs",
        "fournisseurs",
        "vendeurs",
        "clients",
        "livreurs",
        "affilies",
      ].includes(section)
    ) {
      const wanted: Record<string, string> = {
        fournisseurs: "fournisseur",
        vendeurs: "vendeur",
        clients: "client",
        livreurs: "livreur",
        affilies: "affilie",
      };
      return state.users
        .filter(
          (u: any) => section === "utilisateurs" || u.role === wanted[section],
        )
        .map((u: any) => [
          u.id,
          u.name,
          u.email,
          roles[u.role as Role]?.label || u.role,
          u.status || "Actif",
        ]);
    }
    if (section === "catalogue-fournisseurs")
      return products.map((p) => [
        p.id,
        p.name,
        p.category,
        `${p.cost.toLocaleString("fr-FR")} FCFA`,
        p.supplier,
      ]);
    if (section === "mes-produits")
      return state.products.map((p) => {
        const imported = state.importedProducts.find((ip) => ip.productId === p.id);
        const margin = imported ? p.price - imported.supplierCost : 0;
        return [
          p.id,
          imported?.customTitle || p.name,
          p.category,
          `${p.price.toLocaleString("fr-FR")} FCFA`,
          imported
            ? `${margin.toLocaleString("fr-FR")} FCFA`
            : "Produit propre",
          imported ? imported.supplierName : "—",
          imported?.visible ? "Visible" : "Masqué",
        ];
      });
    if (section === "commandes")
      return state.orders.map((o) => [
        o.id,
        o.items?.[0]?.productName || (o as any).product || "Produit",
        o.customerName || (o as any).customer,
        `${(o.totalAmount || (o as any).amount || 0).toLocaleString("fr-FR")} FCFA`,
        o.status,
      ]);
    if (section === "favoris")
      return state.products
        .filter((p) => state.favorites.includes(p.id))
        .map((p) => [
          p.id,
          p.name,
          p.category,
          `${p.price.toLocaleString("fr-FR")} FCFA`,
          "Enregistré",
        ]);
    if (section === "sites")
      return sites.map((s) => [
        s.id,
        s.name,
        s.category,
        `${s.fee.toLocaleString("fr-FR")} FCFA`,
        `${s.commission}%`,
      ]);
    if (section === "mes-sites")
      return sites
        .filter((s) => state.ownedSites.includes(s.id))
        .map((s) => [
          s.id,
          s.name,
          s.category,
          `${s.products} produits`,
          `${s.commission}%`,
        ]);
    if (section === "produits" && role === "fournisseur")
      return products.map((p) => [
        p.id,
        p.name,
        p.category,
        `${p.cost.toLocaleString("fr-FR")} FCFA`,
        "Publié",
      ]);
    if (section === "produits" && role === "admin")
      return products.map((p) => [
        p.id,
        p.name,
        p.category,
        `${p.price.toLocaleString("fr-FR")} FCFA`,
        "Publié",
      ]);
    if (section === "produits" && role === "affilie")
      return products
        .filter((p) =>
          sites
            .filter((s) => state.ownedSites.includes(s.id))
            .some((s) => s.category === p.category),
        )
        .slice(0, 30)
        .map((p) => [
          p.id,
          p.name,
          p.category,
          `${p.price.toLocaleString("fr-FR")} FCFA`,
          "Disponible",
        ]);
    if (section === "paiements" || section === "transactions")
      return state.transactions.map((t) => [
        t.id,
        t.label,
        `${t.amount.toLocaleString("fr-FR")} FCFA`,
        t.status,
        t.date,
      ]);
    if (section === "commissions")
      return state.commissions.map((c) => [
        c.id,
        c.site,
        `${c.amount.toLocaleString("fr-FR")} FCFA`,
        c.status,
        c.date,
      ]);
    if (section === "missions")
      return state.missions.map((m) => [
        m.id,
        m.order,
        `${m.pickup} → ${m.drop}`,
        "—",
        m.status,
      ]);
    return (
      sampleRows[section] ||
      sampleRows[section === "expeditions" ? "livraisons" : "commandes"] ||
      []
    );
  }, [section, role, state]);
  const filtered = data.filter(
    (r: any[]) =>
      r.join(" ").toLowerCase().includes(query.toLowerCase()) &&
      (filter === "Tous" || r[r.length - 1] === filter),
  );
  const doLogout = () => {
    setState({ ...state, session: null });
    router.push("/auth/login");
  };
  const act = (row: any[], action: string) => {
    if (action === "delete") {
      if (!confirm("Confirmer la suppression de cet élément ?")) return;
      toast("Élément supprimé de la démonstration.");
      return;
    }
    if (action === "accept" && section === "missions") {
      const next = {
        ...state,
        missions: state.missions.map((m) =>
          m.id === row[0] ? { ...m, status: "Mission acceptée" } : m,
        ),
      };
      setState(next);
      toast("Mission acceptée.");
      return;
    }
    if (action === "import") {
      const p = products.find((x) => x.id === row[0]);
      if (p) {
        const exists = state.products.some((x) => x.id === p.id);
        if (exists) {
          toast("Produit déjà dans votre catalogue.");
          return;
        }
        if (
          !confirm(
            `Confirmer le paiement fournisseur simulé de ${p.cost.toLocaleString("fr-FR")} FCFA pour ${p.name} ?`,
          )
        )
          return;
        setState({
          ...state,
          products: [
            ...state.products,
            { ...p, price: Math.round(p.cost * 1.45) },
          ],
          transactions: [
            {
              id: `TRX-${Date.now()}`,
              label: `Achat fournisseur · ${p.name}`,
              amount: p.cost,
              status: "Confirmée",
              date: new Date().toLocaleDateString("fr-FR"),
            },
            ...state.transactions,
          ],
        });
        toast("Paiement confirmé. Produit importé dans votre catalogue.");
      }
      return;
    }
    if (action === "status") {
      const next = {
        ...state,
        orders: state.orders.map((o) =>
          o.id === row[0]
            ? {
                ...o,
                status:
                  o.status === "confirmee"
                    ? ("en_preparation" as OrderStatus)
                    : o.status === "en_preparation"
                      ? ("expediee" as OrderStatus)
                      : ("livree" as OrderStatus),
              }
            : o,
        ),
      };
      setState(next);
      toast("Statut de commande mis à jour.");
      return;
    }
    if (action === "toggle") {
      const next = {
        ...state,
        users: state.users.map((u: any) =>
          u.id === row[0]
            ? { ...u, status: u.status === "Suspendu" ? "Actif" : "Suspendu" }
            : u,
        ),
      };
      setState(next);
      toast("Statut du compte mis à jour.");
      return;
    }
    toast("Action effectuée dans la démonstration.");
  };
  const handleProcessPayment = (request: {
    orderId: string;
    beneficiaryType: "fournisseur" | "vendeur" | "livreur";
    amount: number;
    method: any;
    accountDetails: string;
  }) => {
    const escrowAccount = state.escrowAccounts.find((e: any) => e.orderId === request.orderId);
    if (!escrowAccount) {
      toast("Erreur: Compte de séquestre introuvable.");
      return;
    }

    const validation = validateBeforeProcessingPayment(
      escrowAccount,
      request.beneficiaryType,
      request.amount,
      request.method,
      request.accountDetails,
      state.distributions,
    );

    if (!validation.valid) {
      toast("Erreur de validation: " + validation.error);
      return;
    }

    const auditLog = createFinancialAuditLog(
      "INITIATE_TRANSFER",
      request.orderId,
      request.amount,
      request.beneficiaryType,
      session?.name || "Admin",
      `Transfert depuis NEXORA, Méthode: ${request.method}, Compte bénéficiaire: ${request.accountDetails.substring(0, 3)}***`,
    );

    const newDistribution = {
      id: `DIST-${Date.now()}`,
      orderId: request.orderId,
      beneficiaryId: request.beneficiaryType === "fournisseur"
        ? escrowAccount.supplierId
        : request.beneficiaryType === "vendeur"
        ? escrowAccount.sellerId
        : escrowAccount.deliveryDriverId || "LIV-UNKNOWN",
      beneficiaryName: request.beneficiaryType === "fournisseur"
        ? escrowAccount.supplierName
        : request.beneficiaryType === "vendeur"
        ? escrowAccount.sellerName
        : escrowAccount.deliveryDriverName || "Livreur inconnu",
      beneficiaryType: request.beneficiaryType,
      amount: request.amount,
      method: request.method,
      accountDetails: request.accountDetails,
      status: "en_cours" as const,
      reference: `REF-${Date.now()}`,
      initiatedBy: session?.name || "Admin",
      initiatedAt: new Date().toISOString(),
      auditLog,
    };

    setState({
      ...state,
      distributions: [newDistribution, ...state.distributions],
    });
    toast("Transfert initié avec succès depuis le compte NEXORA. Référence: " + newDistribution.reference);
    setDistributionModalOpen(false);
  };

  const handleProcessDirectPayment = (payment: {
    beneficiaryId: string;
    beneficiaryName: string;
    beneficiaryType: "fournisseur" | "vendeur" | "livreur";
    amount: number;
    method: any;
    accountDetails: string;
  }) => {
    const auditLog = createFinancialAuditLog(
      "DIRECT_PAYMENT",
      "DIRECT",
      payment.amount,
      payment.beneficiaryType,
      session?.name || "Admin",
      `Paiement direct, Méthode: ${payment.method}, Compte bénéficiaire: ${payment.accountDetails.substring(0, 3)}***`,
    );

    const newDistribution = {
      id: `DIST-${Date.now()}`,
      orderId: "DIRECT",
      beneficiaryId: payment.beneficiaryId,
      beneficiaryName: payment.beneficiaryName,
      beneficiaryType: payment.beneficiaryType,
      amount: payment.amount,
      method: payment.method,
      accountDetails: payment.accountDetails,
      status: "en_cours" as const,
      reference: `REF-DIRECT-${Date.now()}`,
      initiatedBy: session?.name || "Admin",
      initiatedAt: new Date().toISOString(),
      auditLog,
    };

    setState({
      ...state,
      distributions: [newDistribution, ...state.distributions],
    });
    toast(`Paiement direct de ${payment.amount.toLocaleString("fr-FR")} FCFA envoyé à ${payment.beneficiaryName}. Référence: ${newDistribution.reference}`);
  };

  const handleSendMessage = (message: {
    conversationId: string;
    receiverId: string;
    content: string;
    type: any;
    orderId?: string;
    location?: { lat: number; lng: number; address: string };
  }) => {
    const receiver = state.users.find((u: any) => u.id === message.receiverId);
    if (!receiver) return;

    const newMessage = {
      id: `MSG-${Date.now()}`,
      conversationId: message.conversationId,
      senderId: session?.id || "",
      senderName: session?.name || "Utilisateur",
      senderRole: session?.role || "client",
      receiverId: message.receiverId,
      receiverName: receiver.name,
      receiverRole: receiver.role,
      content: message.content,
      type: message.type,
      status: "sent" as const,
      orderId: message.orderId,
      location: message.location,
      createdAt: new Date().toISOString(),
    };

    setState({
      ...state,
      messages: [newMessage, ...state.messages],
      conversations: state.conversations.map((c: any) =>
        c.id === message.conversationId
          ? { ...c, lastMessage: newMessage, updatedAt: new Date().toISOString() }
          : c
      ),
    });
  };

  const handleMarkAsRead = (conversationId: string) => {
    setState({
      ...state,
      conversations: state.conversations.map((c: any) =>
        c.id === conversationId ? { ...c, unreadCount: 0 } : c
      ),
      messages: state.messages.map((m: any) =>
        m.conversationId === conversationId && m.receiverId === session?.id
          ? { ...m, status: "read", readAt: new Date().toISOString() }
          : m
      ),
    });
  };
  const handleResolveDispute = (disputeId: string, resolution: string, refundAmount?: number) => {
    const next = {
      ...state,
      disputes: state.disputes.map((d: any) =>
        d.id === disputeId
          ? {
              ...d,
              status: "resolu",
              resolution,
              refundAmount,
              refundStatus: refundAmount ? "en_attente" : undefined,
              resolvedAt: new Date().toISOString(),
              adminId: session?.id,
            }
          : d,
      ),
    };
    setState(next);
    toast("Litige résolu avec succès.");
  };
  const handleSaveAffiliateSite = (siteData: Partial<AffiliateSite> & Pick<AffiliateSite, "name" | "category" | "description" | "accessType" | "maxProducts" | "products">) => {
    const slug = siteData.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    const newSite: AffiliateSite = {
      ...siteData,
      slug,
      coverImage: siteData.coverImage || undefined,
      logo: siteData.logo || undefined,
      accessFee: siteData.accessFee || 0,
      status: siteData.status || "brouillon",
      createdBy: session?.name || "Admin",
      id: `ASITE-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setState({
      ...state,
      affiliateSites: [newSite, ...state.affiliateSites],
    });
    toast("Site d'affiliation créé avec succès.");
  };
  const handleToggleSiteStatus = (siteId: string) => {
    const next = {
      ...state,
      affiliateSites: state.affiliateSites.map((s: AffiliateSite) =>
        s.id === siteId
          ? { ...s, status: s.status === "publie" ? "desactive" : "publie" as AffiliateSiteStatus, updatedAt: new Date().toISOString() }
          : s,
      ),
    };
    setState(next);
    toast("Statut du site mis à jour.");
  };
  const handleDeleteSite = (siteId: string) => {
    const next = {
      ...state,
      affiliateSites: state.affiliateSites.filter((s: AffiliateSite) => s.id !== siteId),
    };
    setState(next);
    toast("Site supprimé.");
  };
  const handlePurchaseSiteAccess = (siteId: string, amount: number) => {
    const site = state.affiliateSites.find((s: AffiliateSite) => s.id === siteId);
    if (!site) return;

    const newAccess = {
      id: `AACC-${Date.now()}`,
      siteId,
      affiliateId: session?.id || "",
      affiliateName: session?.name || "Affilié",
      status: "active" as const,
      accessDate: new Date().toISOString(),
      paymentReference: `TRX-${Date.now()}`,
      paymentAmount: amount,
      paymentDate: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    setState({
      ...state,
      ownedSites: [...state.ownedSites, siteId],
      affiliateSiteAccess: [newAccess, ...state.affiliateSiteAccess],
      transactions: [
        {
          id: `TRX-${Date.now()}`,
          label: `Accès ${site.name}`,
          amount,
          status: "Confirmée",
          date: new Date().toLocaleDateString("fr-FR"),
        },
        ...state.transactions,
      ],
    });
    toast("Accès au site confirmé.");
  };
  const handleGenerateAffiliateLink = (productId: string, siteId: string, productName: string) => {
    const existingLink = state.affiliateLinks.find(
      (l: any) => l.affiliateId === session?.id && l.productId === productId,
    );

    if (existingLink) {
      toast("Lien affilié existant copié !");
      return;
    }

    const newLink = {
      id: `ALINK-${Date.now()}`,
      affiliateId: session?.id || "",
      affiliateName: session?.name || "Affilié",
      siteId,
      siteName: state.affiliateSites.find((s: AffiliateSite) => s.id === siteId)?.name || "",
      productId,
      productName,
      link: `nexora.demo/ref/${session?.id}/${productId}`,
      status: "actif" as const,
      clicks: 0,
      conversions: 0,
      commissionEarned: 0,
      createdAt: new Date().toISOString(),
    };

    setState({
      ...state,
      affiliateLinks: [newLink, ...state.affiliateLinks],
    });
    toast("Lien affilié généré et copié !");
  };
  const create = () => {
    if (!formName.trim()) {
      toast("Veuillez renseigner un nom.");
      return;
    }
    if (section === "mes-produits" || section === "produits") {
      const item = {
        id: `PRD-${Date.now()}`,
        name: formName,
        category: formDetail || "Divers",
        price: Number(formPrice) || 10000,
        cost: 0,
        supplier: "Mon catalogue",
        shop: "Ma boutique",
        emoji: "□",
        rating: 5,
        stock: 10,
      };
      setState({ ...state, products: [item, ...state.products] });
      toast("Produit ajouté au catalogue.");
    } else {
      setState({
        ...state,
        activity: [
          { label: formName, date: new Date().toLocaleDateString("fr-FR") },
          ...state.activity,
        ],
      });
      toast("Élément créé.");
    }
    setModal(false);
    setFormName("");
    setFormPrice("");
    setFormDetail("");
  };
  const dashboard = section === "dashboard";
  const isList = [
    "catalogue-fournisseurs",
    "mes-produits",
    "produits",
    "commandes",
    "utilisateurs",
    "fournisseurs",
    "vendeurs",
    "clients",
    "livreurs",
    "missions",
    "livraisons",
    "historique",
    "expeditions",
    "paiements",
    "transactions",
    "commissions",
    "favoris",
    "sites",
    "mes-sites",
    "affilies",
    "signalements",
  ].includes(section);
  const actionLabel =
    section === "catalogue-fournisseurs"
      ? "Importer"
      : section === "missions"
        ? "Accepter"
        : section === "commandes"
          ? "Mettre à jour"
          : "Gérer";
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="side-brand">
          <Brand />
        </div>
        <div className="side-label">{config.label}</div>
        <nav className="side-nav">
          {config.items.map(([label, path]) => {
            const Icon = icons[path] || Package;
            return (
              <Link
                key={path}
                href={`/${role}/${path}`}
                onClick={() => setOpen(false)}
                className={`side-link ${active === path ? "active" : ""}`}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="side-bottom">
          <div className="user-mini">
            <div className="avatar">
              {(session?.name || roles[role].label).slice(0, 1).toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <strong>{session?.name || roles[role].label}</strong>
              <span>{roles[role].label}</span>
            </div>
            <button
              onClick={doLogout}
              title="Déconnexion"
              style={{ border: 0, background: "none", color: "#7c899b" }}
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
      <main className="app-main">
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
            <button className="mobile-menu" onClick={() => setOpen(!open)}>
              <Menu size={20} />
            </button>
            <div className="topbar-title">{title}</div>
          </div>
          <div className="top-actions">
            <span className="status info">Mode démonstration</span>
            <Bell size={17} />
            <div className="avatar">
              {(session?.name || "N").slice(0, 1).toUpperCase()}
            </div>
          </div>
        </header>
        <div className="app-content">
          {dashboard ? (
            <Dashboard
              role={role}
              session={session}
              state={state}
              routerPush={(p: string) => router.push(p)}
            />
          ) : (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">{config.label}</span>
                  <h1>{title}</h1>
                  <p>{descriptionFor(role, section)}</p>
                </div>
                {[
                  "mes-produits",
                  "produits",
                  "utilisateurs",
                  "sites-affiliation",
                  "adresses",
                  "parametres",
                ].includes(section) && (
                  <button
                    className="btn btn-primary"
                    onClick={() => setModal(true)}
                  >
                    <Plus size={15} />{" "}
                    {section === "sites-affiliation"
                      ? "Créer un site"
                      : "Ajouter"}
                  </button>
                )}
              </div>
              {section === "sites" && role === "affilie" ? (
                <AffiliateSitesCatalog
                  sites={state.affiliateSites}
                  ownedSiteIds={state.ownedSites}
                  onDiscoverSite={(siteId) => {
                    toast(`Ouverture du site ${siteId}`);
                  }}
                  onPurchaseAccess={handlePurchaseSiteAccess}
                />
              ) : section === "mes-sites" && role === "affilie" ? (
                <MyAffiliateSites
                  sites={state.affiliateSites}
                  ownedSiteIds={state.ownedSites}
                  affiliateId={session?.id || ""}
                  affiliateName={session?.name || "Affilié"}
                  onViewSite={(siteId) => toast(`Détails du site ${siteId}`)}
                  onGenerateLink={handleGenerateAffiliateLink}
                />
              ) : (
                <>
                  {section === "ma-boutique" ? (
                    <>
                      <MaBoutique
                        products={products}
                        importedProducts={state.importedProducts}
                        shop={getShopBySeller(state.session?.id || "")}
                        onProductClick={(product) => {
                          setSelectedProduct(product);
                          setDetailModalOpen(true);
                        }}
                      />
                    </>
                  ) : section === "parametres" && role === "vendeur" ? (
                    <>
                      <ShopSettings
                        sellerId={state.session?.id || ""}
                        setState={setState}
                        state={state}
                        toast={toast}
                      />
                    </>
                  ) : section === "produits" && role === "fournisseur" ? (
                    <>
                      <FournisseurProduits
                        onAddProduct={() => setProductFormOpen(true)}
                        onEditProduct={(product) => {
                          setSelectedProduct(product);
                          setProductFormOpen(true);
                        }}
                        onDeleteProduct={(product) => {
                          const next = {
                            ...state,
                            products: state.products.filter((p) => p.id !== product.id),
                          };
                          setState(next);
                          toast("Produit supprimé avec succès");
                        }}
                      />
                    </>
                  ) : section === "dashboard" && role === "client" ? (
                    <ClientDashboard />
                  ) : section === "produits" && role === "client" ? (
                    <TousLesProduits />
                  ) : section === "commandes" && role === "client" ? (
                    <ClientCommandes />
                  ) : section === "favoris" && role === "client" ? (
                    <ClientFavoris />
                  ) : section === "panier" && role === "client" ? (
                    <ClientPanier />
                  ) : section === "adresses" && role === "client" ? (
                    <ClientAdresses />
                  ) : section === "paiements" && role === "client" ? (
                    <ClientPaiements />
                  ) : section === "notifications" && role === "client" ? (
                    <ClientNotifications />
                  ) : section === "sites" && role === "client" ? (
                    <ClientSites />
                  ) : section === "messages" ? (
                    <Messaging
                      conversations={state.conversations.filter((c: any) =>
                        c.participants.some((p: any) => p.id === session?.id)
                      )}
                      messages={state.messages}
                      currentUserId={session?.id || ""}
                      currentUserRole={session?.role || "client"}
                      currentUserName={session?.name || "Utilisateur"}
                      onSendMessage={handleSendMessage}
                      onMarkAsRead={handleMarkAsRead}
                      orders={state.orders.filter((o: any) =>
                        o.customerId === session?.id || o.sellerId === session?.id
                      )}
                    />
                  ) : section === "profil" || section === "adresses" ? (
                    <div className="panel">
                      <div className="panel-head">
                        <h3>
                          {section === "adresses"
                            ? "Mes adresses enregistrées"
                            : "Informations du compte"}
                        </h3>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => toast("Modifications enregistrées.")}
                        >
                          Enregistrer les modifications
                        </button>
                      </div>
                      <div className="panel-body">
                        <div className="form-grid">
                          {(section === "adresses"
                            ? [
                                "Nom du destinataire",
                                "Téléphone",
                                "Ville",
                                "Quartier",
                                "Adresse détaillée",
                              ]
                            : [
                                "Nom complet",
                                "Adresse e-mail",
                                "Téléphone",
                                "Pays",
                                "Langue",
                                "Devise",
                              ]
                          ).map((x, i) => (
                            <div className="field" key={x}>
                              <label>{x}</label>
                              <input
                                className="input"
                                defaultValue={
                                  i === 0
                                    ? session?.name || "Utilisateur Démo"
                                    : i === 1
                                      ? session?.email || "demo@nexora.demo"
                                      : i === 2
                                        ? "+229 01 00 00 00 00"
                                        : i === 3
                                          ? "Bénin"
                                          : i === 4
                                            ? "Français"
                                            : "FCFA"
                                }
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : section === "marketing" ? (
                    <div className="content-grid">
                      <div className="panel">
                        <div className="panel-head">
                          <h3>Outils marketing</h3>
                        </div>
                        <div className="panel-body">
                          <h3 style={{ marginBottom: 10 }}>
                            Code de réduction
                          </h3>
                          <div className="toolbar">
                            <input className="input" placeholder="NOMDUBON" />
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => toast("Code promotionnel créé.")}
                            >
                              Créer un code
                            </button>
                          </div>
                          <p className="muted">
                            Créez des offres promotionnelles pour votre
                            boutique.
                          </p>
                        </div>
                      </div>
                      <div className="panel">
                        <div className="panel-head">
                          <h3>Performance</h3>
                        </div>
                        <div className="panel-body">
                          <h2>1 248</h2>
                          <p className="muted">
                            Visites de la boutique ce mois-ci
                          </p>
                          <span className="status success">+18,2% ce mois</span>
                        </div>
                      </div>
                    </div>
                  ) : section === "liens" ? (
                    <div className="panel">
                      <div className="panel-head">
                        <h3>Mes liens de promotion</h3>
                        <span className="status info">Identifiant {session?.id || "AFF..."}</span>
                      </div>
                      <div className="panel-body">
                        <p
                          className="muted"
                          style={{ fontSize: 11, marginBottom: 15 }}
                        >
                          Les liens sont disponibles pour les produits des sites
                          auxquels vous avez souscrit.
                        </p>
                        {products
                          .filter((p) =>
                            sites
                              .filter((s) => state.ownedSites.includes(s.id))
                              .some((s) => s.category === p.category),
                          )
                          .slice(0, 15)
                          .map((p) => (
                            <div
                              key={p.id}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 12,
                                padding: "12px 0",
                                borderBottom: "1px solid #edf0f4",
                              }}
                            >
                              <div>
                                <b style={{ fontSize: 12 }}>{p.name}</b>
                                <div
                                  className="muted"
                                  style={{ fontSize: 10, marginTop: 4 }}
                                >
                                  {p.shop} · {p.price.toLocaleString("fr-FR")}{" "}
                                  FCFA
                                </div>
                                <code
                                  style={{ fontSize: 10, color: "#2563eb" }}
                                >
                                  nexora.demo/marketplace/products/{p.id}
                                  ?ref=AFF1025
                                </code>
                              </div>
                              <button
                                className="btn btn-outline btn-sm"
                                onClick={() => {
                                  const link = `${location.origin}/marketplace/products/${p.id}?ref=AFF1025`;
                                  navigator.clipboard?.writeText(link);
                                  toast("Lien d’affiliation copié.");
                                }}
                              >
                                <Copy size={12} /> Copier
                              </button>
                            </div>
                          ))}
                        {!state.ownedSites.length && (
                          <div className="empty-state">
                            Achetez l’accès à un site pour générer vos premiers
                            liens.
                          </div>
                        )}
                      </div>
                    </div>
                  ) : section === "statistiques" && role === "fournisseur" ? (
                    <div className="content-grid">
                      <div className="panel">
                        <div className="panel-head">
                          <h3>Statistiques fournisseur</h3>
                        </div>
                        <div className="panel-body">
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Produits publiés</span>
                              <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.products.filter((p: any) => p.supplier === state.session?.name).length}</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Commandes reçues</span>
                              <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.orders.filter((o: any) => o.items?.some((i: any) => state.products.find((p: any) => p.id === i.productId)?.supplier === state.session?.name)).length}</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Revenus estimés</span>
                              <strong style={{ fontSize: "20px", color: "#16a34a", display: "block" }}>{state.orders.filter((o: any) => o.items?.some((i: any) => state.products.find((p: any) => p.id === i.productId)?.supplier === state.session?.name)).reduce((sum: number, o: any) => sum + o.totalCost, 0).toLocaleString("fr-FR")} FCFA</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Stock total</span>
                              <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.products.filter((p: any) => p.supplier === state.session?.name).reduce((sum: number, p: any) => sum + p.stock, 0)}</strong>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : section === "statistiques" && role === "vendeur" ? (
                    <div className="content-grid">
                      <div className="panel">
                        <div className="panel-head">
                          <h3>Statistiques vendeur</h3>
                        </div>
                        <div className="panel-body">
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Produits importés</span>
                              <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.importedProducts.length}</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Commandes reçues</span>
                              <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.orders.filter((o: any) => o.sellerId === state.session?.id).length}</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Chiffre d'affaires</span>
                              <strong style={{ fontSize: "20px", color: "#16a34a", display: "block" }}>{state.orders.filter((o: any) => o.sellerId === state.session?.id).reduce((sum: number, o: any) => sum + o.totalAmount, 0).toLocaleString("fr-FR")} FCFA</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Marge totale</span>
                              <strong style={{ fontSize: "20px", color: "#16a34a", display: "block" }}>{state.orders.filter((o: any) => o.sellerId === state.session?.id).reduce((sum: number, o: any) => sum + o.margin, 0).toLocaleString("fr-FR")} FCFA</strong>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : section === "finances" && role === "vendeur" ? (
                    <div className="content-grid">
                      <div className="panel">
                        <div className="panel-head">
                          <h3>Finances vendeur</h3>
                        </div>
                        <div className="panel-body">
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Solde disponible</span>
                              <strong style={{ fontSize: "20px", color: "#16a34a", display: "block" }}>{state.distributions.filter((d: any) => d.beneficiaryId === state.session?.id && d.beneficiaryType === "vendeur" && d.status === "termine").reduce((sum: number, d: any) => sum + d.amount, 0).toLocaleString("fr-FR")} FCFA</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>En attente de distribution</span>
                              <strong style={{ fontSize: "20px", color: "#f59e0b", display: "block" }}>{state.escrowAccounts.filter((e: any) => e.sellerId === state.session?.id && e.status === "eligible_distribution").reduce((sum: number, e: any) => sum + e.sellerAmount, 0).toLocaleString("fr-FR")} FCFA</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Total distribué</span>
                              <strong style={{ fontSize: "20px", color: "#64748b", display: "block" }}>{state.distributions.filter((d: any) => d.beneficiaryId === state.session?.id && d.beneficiaryType === "vendeur" && d.status === "termine").reduce((sum: number, d: any) => sum + d.amount, 0).toLocaleString("fr-FR")} FCFA</strong>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="panel">
                        <div className="panel-head">
                          <h3>Historique des paiements</h3>
                        </div>
                        <div className="panel-body">
                          {state.distributions.filter((d: any) => d.beneficiaryId === state.session?.id && d.beneficiaryType === "vendeur").length > 0 ? (
                            <div style={{ display: "grid", gap: "8px" }}>
                              {state.distributions.filter((d: any) => d.beneficiaryId === state.session?.id && d.beneficiaryType === "vendeur").slice(0, 5).map((dist: any) => (
                                <div key={dist.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px", background: "#f8fafc", borderRadius: "6px", fontSize: "12px" }}>
                                  <div>
                                    <strong>{dist.id}</strong>
                                    <span className="muted"> - {dist.orderId}</span>
                                  </div>
                                  <div style={{ textAlign: "right" }}>
                                    <strong>{dist.amount.toLocaleString("fr-FR")} FCFA</strong>
                                    <span className={`status ${dist.status === "termine" ? "success" : "warning"}`}>{dist.status}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="empty-state">
                              <span>Aucun paiement enregistré</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : section === "revenus" && role === "livreur" ? (
                    <div className="content-grid">
                      <div className="panel">
                        <div className="panel-head">
                          <h3>Revenus livreur</h3>
                        </div>
                        <div className="panel-body">
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Missions complétées</span>
                              <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.missions.filter((m: any) => m.status === "Terminée").length}</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Revenus totaux</span>
                              <strong style={{ fontSize: "20px", color: "#16a34a", display: "block" }}>{(state.missions.filter((m: any) => m.status === "Terminée").length * 1500).toLocaleString("fr-FR")} FCFA</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Missions disponibles</span>
                              <strong style={{ fontSize: "20px", color: "#f59e0b", display: "block" }}>{state.missions.filter((m: any) => m.status === "Disponible").length}</strong>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : section === "historique" && role === "livreur" ? (
                    <div className="panel">
                      <div className="panel-head">
                        <h3>Historique des livraisons</h3>
                      </div>
                      <div className="panel-body">
                        <div className="table-wrap">
                          <table>
                            <thead>
                              <tr>
                                <th>Mission</th>
                                <th>Commande</th>
                                <th>Itinéraire</th>
                                <th>Statut</th>
                                <th>Date</th>
                              </tr>
                            </thead>
                            <tbody>
                              {state.missions.map((mission: any) => (
                                <tr key={mission.id}>
                                  <td><strong>{mission.id}</strong></td>
                                  <td>{mission.order}</td>
                                  <td>{mission.pickup} → {mission.drop}</td>
                                  <td><span className={`status ${mission.status === "Terminée" ? "success" : mission.status === "Disponible" ? "warning" : "info"}`}>{mission.status}</span></td>
                                  <td>{new Date().toLocaleDateString("fr-FR")}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  ) : section === "statistiques" && role === "affilie" ? (
                    <div className="content-grid">
                      <div className="panel">
                        <div className="panel-head">
                          <h3>Statistiques affilié</h3>
                        </div>
                        <div className="panel-body">
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Sites accessibles</span>
                              <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.ownedSites.length}</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Liens générés</span>
                              <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.affiliateLinks.filter((l: any) => l.affiliateId === state.session?.id).length}</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Clics totaux</span>
                              <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.affiliateLinks.filter((l: any) => l.affiliateId === state.session?.id).reduce((sum: number, l: any) => sum + l.clicks, 0)}</strong>
                            </div>
                            <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                              <span className="muted" style={{ fontSize: "11px" }}>Commissions disponibles</span>
                              <strong style={{ fontSize: "20px", color: "#16a34a", display: "block" }}>{state.affiliateCommissions.filter((c: any) => c.affiliateId === state.session?.id && c.status === "disponible").reduce((sum: number, c: any) => sum + c.amount, 0).toLocaleString("fr-FR")} FCFA</strong>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : section === "signalements" && role === "admin" ? (
                    <div className="panel">
                      <div className="panel-head">
                        <h3>Signalements</h3>
                      </div>
                      <div className="panel-body">
                        <div className="empty-state">
                          <span>Aucun signalement enregistré pour le moment</span>
                        </div>
                      </div>
                    </div>
                  ) : section === "sites-affiliation" && role === "admin" ? (
                    <div className="panel">
                      <div className="panel-head">
                        <h3>Sites d'affiliation</h3>
                      </div>
                      <div className="panel-body">
                        <p className="muted">Cette section est gérée via la page "Affiliation" → "Sites d'affiliation"</p>
                      </div>
                    </div>
                  ) : section === "distribution-gains" ? (
                    <>
                      <div className="toolbar" style={{ marginBottom: "16px" }}>
                        {[
                          { id: "vue-generale", label: "Vue générale" },
                          { id: "fonds-bloques", label: "Fonds bloqués" },
                          { id: "commandes-distribuer", label: "Commandes à distribuer" },
                          { id: "distributions-attente", label: "Distributions en attente" },
                          { id: "paiement-direct", label: "Paiement direct" },
                          { id: "paiements-fournisseurs", label: "Paiements fournisseurs" },
                          { id: "paiements-vendeurs", label: "Paiements vendeurs" },
                          { id: "paiements-livreurs", label: "Paiements livreurs" },
                          { id: "historique-distributions", label: "Historique" },
                          { id: "litiges-remboursements", label: "Litiges" },
                        ].map((sub) => (
                          <button
                            key={sub.id}
                            className={`btn ${distributionSubSection === sub.id ? "btn-primary" : "btn-outline"} btn-sm`}
                            onClick={() => setDistributionSubSection(sub.id)}
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                      {distributionSubSection === "vue-generale" ? (
                        <EscrowDashboard
                          escrowAccounts={state.escrowAccounts}
                          distributions={state.distributions}
                          disputes={state.disputes}
                          onNavigate={(sub) => setDistributionSubSection(sub)}
                        />
                      ) : distributionSubSection === "commandes-distribuer" || distributionSubSection === "fonds-bloques" ? (
                        <OrdersToDistribute
                          escrowAccounts={
                            distributionSubSection === "fonds-bloques"
                              ? state.escrowAccounts.filter((e: any) => e.status === "fonds_bloques")
                              : state.escrowAccounts.filter((e: any) => e.status === "eligible_distribution")
                          }
                          onViewDistribution={(orderId) => {
                            setSelectedEscrowOrder(orderId);
                            setDistributionModalOpen(true);
                          }}
                        />
                      ) : distributionSubSection === "historique-distributions" ? (
                        <DistributionHistory distributions={state.distributions} />
                      ) : distributionSubSection === "distributions-attente" ? (
                        <DistributionHistory distributions={state.distributions.filter((d: any) => d.status === "en_attente" || d.status === "en_cours")} />
                      ) : distributionSubSection === "paiements-fournisseurs" ? (
                        <DistributionHistory distributions={state.distributions.filter((d: any) => d.beneficiaryType === "fournisseur")} />
                      ) : distributionSubSection === "paiements-vendeurs" ? (
                        <DistributionHistory distributions={state.distributions.filter((d: any) => d.beneficiaryType === "vendeur")} />
                      ) : distributionSubSection === "paiements-livreurs" ? (
                        <DistributionHistory distributions={state.distributions.filter((d: any) => d.beneficiaryType === "livreur")} />
                      ) : distributionSubSection === "paiement-direct" ? (
                        <DirectPayment
                          users={state.users}
                          onProcessDirectPayment={handleProcessDirectPayment}
                        />
                      ) : distributionSubSection === "litiges-remboursements" ? (
                        <DisputesRefunds
                          disputes={state.disputes}
                          onViewDispute={(disputeId) => toast(`Détails du litige ${disputeId}`)}
                          onResolveDispute={handleResolveDispute}
                        />
                      ) : (
                        <div className="panel">
                          <div className="panel-body">
                            <div className="empty-state">
                              <span>Section {distributionSubSection} - Fonctionnalité en développement</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : section === "affiliation" ? (
                    <>
                      <div className="toolbar" style={{ marginBottom: "16px" }}>
                        {affiliateAdminNav.map((sub) => (
                          <button
                            key={sub[1]}
                            className={`btn ${affiliateSubSection === sub[1] ? "btn-primary" : "btn-outline"} btn-sm`}
                            onClick={() => setAffiliateSubSection(sub[1])}
                          >
                            {sub[0]}
                          </button>
                        ))}
                      </div>
                      {affiliateSubSection === "sites" ? (
                        <AffiliateSitesManagement
                          sites={state.affiliateSites}
                          onViewSite={(siteId) => toast(`Détails du site ${siteId}`)}
                          onEditSite={(siteId) => toast(`Modifier le site ${siteId}`)}
                          onManageProducts={(siteId) => toast(`Gérer les produits du site ${siteId}`)}
                          onToggleStatus={handleToggleSiteStatus}
                          onDeleteSite={handleDeleteSite}
                          onCreateSite={() => setSiteBuilderOpen(true)}
                        />
                      ) : affiliateSubSection === "creer-site" ? (
                        <div className="panel">
                          <div className="panel-body">
                            <div className="empty-state">
                              <button className="btn btn-primary btn-sm" onClick={() => setSiteBuilderOpen(true)}>
                                Créer un nouveau site
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : affiliateSubSection === "vue-generale" ? (
                        <div className="content-grid">
                          <div className="panel">
                            <div className="panel-head">
                              <h3>Vue générale - Affiliation</h3>
                            </div>
                            <div className="panel-body">
                              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Sites actifs</span>
                                  <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.affiliateSites.filter((s: any) => s.status === "publie").length}</strong>
                                </div>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Affiliés actifs</span>
                                  <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.affiliateSiteAccess.filter((a: any) => a.status === "active").length}</strong>
                                </div>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Liens générés</span>
                                  <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.affiliateLinks.length}</strong>
                                </div>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Commissions disponibles</span>
                                  <strong style={{ fontSize: "20px", color: "#16a34a", display: "block" }}>{state.affiliateCommissions.filter((c: any) => c.status === "disponible").reduce((sum: number, c: any) => sum + c.amount, 0).toLocaleString("fr-FR")} FCFA</strong>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="panel">
                            <div className="panel-head">
                              <h3>Derniers paiements d'accès</h3>
                            </div>
                            <div className="panel-body">
                              {state.affiliateAccessPayments.length > 0 ? (
                                <div style={{ display: "grid", gap: "8px" }}>
                                  {state.affiliateAccessPayments.slice(0, 5).map((payment: any) => (
                                    <div key={payment.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px", background: "#f8fafc", borderRadius: "6px", fontSize: "12px" }}>
                                      <div>
                                        <strong>{payment.siteName}</strong>
                                        <span className="muted"> par {payment.affiliateName}</span>
                                      </div>
                                      <div style={{ textAlign: "right" }}>
                                        <strong>{payment.amount.toLocaleString("fr-FR")} FCFA</strong>
                                        <span className={`status ${payment.status === "confirme" ? "success" : "warning"}`}>{payment.status}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="empty-state">
                                  <span>Aucun paiement d'accès enregistré</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ) : affiliateSubSection === "produits" ? (
                        <div className="panel">
                          <div className="panel-head">
                            <h3>Produits des sites d'affiliation</h3>
                          </div>
                          <div className="panel-body">
                            <div style={{ display: "grid", gap: "12px" }}>
                              {state.affiliateSites.map((site: any) => (
                                <div key={site.id} style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                                    <strong>{site.name}</strong>
                                    <span className="muted">{site.products.length} produits</span>
                                  </div>
                                  <div style={{ display: "grid", gap: "6px" }}>
                                    {site.products.slice(0, 3).map((product: any) => (
                                      <div key={product.id} style={{ fontSize: "11px", padding: "8px", background: "white", borderRadius: "4px" }}>
                                        <strong>{product.name}</strong>
                                        <span className="muted"> - {product.price.toLocaleString("fr-FR")} FCFA - Commission: {product.commissionType === "percentage" ? product.commissionValue + "%" : product.commissionValue.toLocaleString("fr-FR") + " FCFA"}</span>
                                      </div>
                                    ))}
                                    {site.products.length > 3 && (
                                      <span className="muted" style={{ fontSize: "10px" }}>+ {site.products.length - 3} autres produits</span>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : affiliateSubSection === "affilies" ? (
                        <div className="panel">
                          <div className="panel-head">
                            <h3>Affiliés inscrits</h3>
                          </div>
                          <div className="panel-body">
                            <div className="table-wrap">
                              <table>
                                <thead>
                                  <tr>
                                    <th>ID</th>
                                    <th>Nom</th>
                                    <th>Sites achetés</th>
                                    <th>Liens générés</th>
                                    <th>Commissions gagnées</th>
                                    <th>Statut</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {state.affiliateSiteAccess.map((access: any) => (
                                    <tr key={access.id}>
                                      <td><strong>{access.affiliateId}</strong></td>
                                      <td>{access.affiliateName}</td>
                                      <td>{state.affiliateSiteAccess.filter((a: any) => a.affiliateId === access.affiliateId).length}</td>
                                      <td>{state.affiliateLinks.filter((l: any) => l.affiliateId === access.affiliateId).length}</td>
                                      <td>{state.affiliateCommissions.filter((c: any) => c.affiliateId === access.affiliateId).reduce((sum: number, c: any) => sum + c.amount, 0).toLocaleString("fr-FR")} FCFA</td>
                                      <td><span className={`status ${access.status === "active" ? "success" : "warning"}`}>{access.status}</span></td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      ) : affiliateSubSection === "paiements-acces" ? (
                        <div className="panel">
                          <div className="panel-head">
                            <h3>Historique des paiements d'accès</h3>
                          </div>
                          <div className="panel-body">
                            <div className="table-wrap">
                              <table>
                                <thead>
                                  <tr>
                                    <th>ID</th>
                                    <th>Site</th>
                                    <th>Affilié</th>
                                    <th>Montant</th>
                                    <th>Méthode</th>
                                    <th>Référence</th>
                                    <th>Date</th>
                                    <th>Statut</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {state.affiliateAccessPayments.map((payment: any) => (
                                    <tr key={payment.id}>
                                      <td><strong>{payment.id}</strong></td>
                                      <td>{payment.siteName}</td>
                                      <td>{payment.affiliateName}</td>
                                      <td>{payment.amount.toLocaleString("fr-FR")} FCFA</td>
                                      <td>{payment.method}</td>
                                      <td>{payment.reference || "—"}</td>
                                      <td>{new Date(payment.initiatedAt).toLocaleDateString("fr-FR")}</td>
                                      <td><span className={`status ${payment.status === "confirme" ? "success" : "warning"}`}>{payment.status}</span></td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      ) : affiliateSubSection === "commissions" ? (
                        <div className="panel">
                          <div className="panel-head">
                            <h3>Commissions des affiliés</h3>
                          </div>
                          <div className="panel-body">
                            <div className="table-wrap">
                              <table>
                                <thead>
                                  <tr>
                                    <th>ID</th>
                                    <th>Affilié</th>
                                    <th>Site</th>
                                    <th>Produit</th>
                                    <th>Montant</th>
                                    <th>Période</th>
                                    <th>Statut</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {state.affiliateCommissions.map((commission: any) => (
                                    <tr key={commission.id}>
                                      <td><strong>{commission.id}</strong></td>
                                      <td>{commission.affiliateName}</td>
                                      <td>{commission.siteName}</td>
                                      <td>{commission.productName}</td>
                                      <td>{commission.amount.toLocaleString("fr-FR")} FCFA</td>
                                      <td>{commission.period}</td>
                                      <td><span className={`status ${commission.status === "disponible" ? "success" : commission.status === "payee" ? "muted" : "warning"}`}>{commission.status}</span></td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      ) : affiliateSubSection === "statistiques" ? (
                        <div className="content-grid">
                          <div className="panel">
                            <div className="panel-head">
                              <h3>Statistiques d'affiliation</h3>
                            </div>
                            <div className="panel-body">
                              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Total commissions générées</span>
                                  <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.affiliateCommissions.reduce((sum: number, c: any) => sum + c.amount, 0).toLocaleString("fr-FR")} FCFA</strong>
                                </div>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Commissions disponibles</span>
                                  <strong style={{ fontSize: "20px", color: "#16a34a", display: "block" }}>{state.affiliateCommissions.filter((c: any) => c.status === "disponible").reduce((sum: number, c: any) => sum + c.amount, 0).toLocaleString("fr-FR")} FCFA</strong>
                                </div>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Commissions payées</span>
                                  <strong style={{ fontSize: "20px", color: "#64748b", display: "block" }}>{state.affiliateCommissions.filter((c: any) => c.status === "payee").reduce((sum: number, c: any) => sum + c.amount, 0).toLocaleString("fr-FR")} FCFA</strong>
                                </div>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Total clics</span>
                                  <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.affiliateLinks.reduce((sum: number, l: any) => sum + l.clicks, 0)}</strong>
                                </div>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Total conversions</span>
                                  <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>{state.affiliateLinks.reduce((sum: number, l: any) => sum + l.conversions, 0)}</strong>
                                </div>
                                <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e7ebf1" }}>
                                  <span className="muted" style={{ fontSize: "11px" }}>Taux de conversion</span>
                                  <strong style={{ fontSize: "20px", color: "#101d35", display: "block" }}>
                                    {state.affiliateLinks.reduce((sum: number, l: any) => sum + l.clicks, 0) > 0
                                      ? ((state.affiliateLinks.reduce((sum: number, l: any) => sum + l.conversions, 0) / state.affiliateLinks.reduce((sum: number, l: any) => sum + l.clicks, 0)) * 100).toFixed(2) + "%"
                                      : "0%"}
                                  </strong>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="panel">
                            <div className="panel-head">
                              <h3>Performance par site</h3>
                            </div>
                            <div className="panel-body">
                              <div style={{ display: "grid", gap: "12px" }}>
                                {state.affiliateSites.map((site: any) => {
                                  const siteLinks = state.affiliateLinks.filter((l: any) => l.siteId === site.id);
                                  const siteCommissions = state.affiliateCommissions.filter((c: any) => c.siteId === site.id);
                                  return (
                                    <div key={site.id} style={{ padding: "12px", background: "#f8fafc", borderRadius: "6px", border: "1px solid #e7ebf1" }}>
                                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                                        <strong>{site.name}</strong>
                                        <span className="muted">{site.products.length} produits</span>
                                      </div>
                                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", fontSize: "11px" }}>
                                        <div>
                                          <span className="muted">Clics:</span>
                                          <strong>{siteLinks.reduce((sum: number, l: any) => sum + l.clicks, 0)}</strong>
                                        </div>
                                        <div>
                                          <span className="muted">Conversions:</span>
                                          <strong>{siteLinks.reduce((sum: number, l: any) => sum + l.conversions, 0)}</strong>
                                        </div>
                                        <div>
                                          <span className="muted">Commissions:</span>
                                          <strong>{siteCommissions.reduce((sum: number, c: any) => sum + c.amount, 0).toLocaleString("fr-FR")} FCFA</strong>
                                        </div>
                                        <div>
                                          <span className="muted">Affiliés:</span>
                                          <strong>{state.affiliateSiteAccess.filter((a: any) => a.siteId === site.id).length}</strong>
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="panel">
                          <div className="panel-body">
                            <div className="empty-state">
                              <span>Section {affiliateSubSection} - Fonctionnalité en développement</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : section === "mes-produits" ? (
                    <>
                      <MesProduits
                        products={products}
                        importedProducts={state.importedProducts}
                        setState={setState}
                        state={state}
                        toast={toast}
                      />
                    </>
                  ) : section === "catalogue-fournisseurs" ? (
                    <>
                      <SupplierCatalogue
                        products={products}
                        query={query}
                        setQuery={setQuery}
                        categoryFilter={categoryFilter}
                        setCategoryFilter={setCategoryFilter}
                        supplierFilter={supplierFilter}
                        setSupplierFilter={setSupplierFilter}
                        priceRange={priceRange}
                        setPriceRange={setPriceRange}
                        sortBy={sortBy}
                        setSortBy={setSortBy}
                        selectedProduct={selectedProduct}
                        setSelectedProduct={setSelectedProduct}
                        setDetailModalOpen={setDetailModalOpen}
                        setImportModalOpen={setImportModalOpen}
                        importedProducts={state.importedProducts}
                      />
                    </>
                  ) : section === "commandes" ? (
                    <>
                      <Commandes
                        sellerId={state.session?.id || ""}
                        orders={state.orders}
                        setState={setState}
                        state={state}
                        toast={toast}
                      />
                    </>
                  ) : (
                    <>
                      <div className="toolbar">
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
                            className="input search-input"
                            style={{ paddingLeft: 31 }}
                            placeholder="Rechercher..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                          />
                        </div>
                        <select
                          className="select"
                          value={filter}
                          onChange={(e) => setFilter(e.target.value)}
                        >
                          <option>Tous</option>
                          {[
                            "Actif",
                            "Publié",
                            "En attente",
                            "Disponible",
                            "nouvelle",
                            "confirmee",
                            "en_preparation",
                            "expediee",
                            "en_livraison",
                            "livree",
                            "annulee",
                          ].map((x) => (
                            <option key={x}>{x}</option>
                          ))}
                        </select>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => {
                            setQuery("");
                            setFilter("Tous");
                          }}
                        >
                          <Filter size={13} /> Réinitialiser
                        </button>
                        <span
                          className="muted"
                          style={{ fontSize: 11, marginLeft: "auto" }}
                        >
                          {filtered.length} résultat(s)
                        </span>
                      </div>
                      <div className="panel">
                        <div className="panel-head">
                          <h3>{title}</h3>
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() =>
                              toast("Export de démonstration préparé.")
                            }
                          >
                            <Download size={13} /> Exporter
                          </button>
                        </div>
                        {filtered.length ? (
                          <div className="table-wrap">
                            <table>
                              <thead>
                                <tr>
                                  {section === "mes-produits" ? (
                                    <>
                                      <th>Référence</th>
                                      <th>Nom</th>
                                      <th>Catégorie</th>
                                      <th>Prix de vente</th>
                                      <th>Marge</th>
                                      <th>Fournisseur</th>
                                      <th>Visibilité</th>
                                      <th>Actions</th>
                                    </>
                                  ) : (
                                    (data[0] || [
                                      "Référence",
                                      "Nom",
                                      "Détail",
                                      "Montant",
                                      "Statut",
                                    ]).map((_: any, i: number) => (
                                      <th key={i}>
                                        {[
                                          "Référence",
                                          "Désignation",
                                          "Informations",
                                          "Montant / Détail",
                                          "Statut",
                                        ][i] || `Champ ${i + 1}`}
                                      </th>
                                    ))
                                  )}
                                  {section !== "mes-produits" && <th>Actions</th>}
                                </tr>
                              </thead>
                              <tbody>
                                {filtered.map((row: any[], i: number) => (
                                  <tr key={i}>
                                    {row.map((v: any, j: number) => (
                                      <td key={j}>
                                        {j === row.length - 1 ? (
                                          <span
                                            className={`status ${String(v).toLowerCase().includes("livr") || String(v).toLowerCase().includes("publi") || String(v).toLowerCase().includes("actif") || String(v).toLowerCase().includes("disponible") ? "success" : String(v).toLowerCase().includes("attente") || String(v).toLowerCase().includes("préparation") ? "warning" : "info"}`}
                                          >
                                            {v}
                                          </span>
                                        ) : j === 0 ? (
                                          <strong>{v}</strong>
                                        ) : (
                                          v
                                        )}
                                      </td>
                                    ))}
                                    <td>
                                      <div style={{ display: "flex", gap: 6 }}>
                                        {section === "mes-produits" ? (
                                          <>
                                            <button
                                              className="btn btn-outline btn-sm"
                                              onClick={() => {
                                                const imported = state.importedProducts.find(
                                                  (ip) => ip.productId === row[0]
                                                );
                                                if (imported) {
                                                  const newPrice = prompt(
                                                    "Nouveau prix de vente (FCFA):",
                                                    imported.sellerPrice.toString()
                                                  );
                                                  if (newPrice && !isNaN(Number(newPrice))) {
                                                    const price = Number(newPrice);
                                                    if (price >= imported.supplierCost) {
                                                      setState({
                                                        ...state,
                                                        importedProducts: state.importedProducts.map((ip) =>
                                                          ip.productId === row[0]
                                                            ? { ...ip, sellerPrice: price }
                                                            : ip
                                                        ),
                                                        products: state.products.map((p) =>
                                                          p.id === row[0] ? { ...p, price } : p
                                                        ),
                                                      });
                                                      toast("Prix de vente mis à jour.");
                                                    } else {
                                                      toast(
                                                        "Le prix doit être supérieur ou égal au prix fournisseur."
                                                      );
                                                    }
                                                  }
                                                }
                                              }}
                                            >
                                              <Edit3 size={12} />
                                            </button>
                                            <button
                                              className="btn btn-outline btn-sm"
                                              onClick={() => act(row, "delete")}
                                            >
                                              <Trash2 size={12} />
                                            </button>
                                          </>
                                        ) : section === "catalogue-fournisseurs" ? (
                                          <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() => act(row, "import")}
                                          >
                                            Importer
                                          </button>
                                        ) : section === "missions" ? (
                                          <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() => act(row, "accept")}
                                          >
                                            Accepter
                                          </button>
                                        ) : section === "commandes" ? (
                                          <button
                                            className="btn btn-outline btn-sm"
                                            onClick={() => act(row, "status")}
                                          >
                                            Mettre à jour
                                          </button>
                                        ) : role === "admin" &&
                                          [
                                            "utilisateurs",
                                            "fournisseurs",
                                            "vendeurs",
                                            "clients",
                                            "livreurs",
                                            "affilies",
                                          ].includes(section) ? (
                                          <button
                                            className="btn btn-outline btn-sm"
                                            onClick={() => act(row, "toggle")}
                                          >
                                            {row[4] === "Suspendu"
                                              ? "Réactiver"
                                              : "Suspendre"}
                                          </button>
                                        ) : section === "produits" &&
                                          role === "affilie" ? (
                                          <button
                                            className="btn btn-outline btn-sm"
                                            onClick={() => {
                                              const link = `${location.origin}/boutiques/nexora-fashion/produit/${row[0]}?ref=AFF1025`;
                                              navigator.clipboard?.writeText(
                                                link,
                                              );
                                              toast(
                                                "Lien d’affiliation copié.",
                                              );
                                            }}
                                          >
                                            <Copy size={12} /> Lien
                                          </button>
                                        ) : (
                                          <>
                                            <button
                                              className="btn btn-outline btn-sm"
                                              onClick={() =>
                                                toast(`Détails de ${row[0]}`)
                                              }
                                              title="Détails"
                                            >
                                              <Eye size={12} />
                                            </button>
                                            <button
                                              className="btn btn-outline btn-sm"
                                              onClick={() => act(row, "delete")}
                                              title="Supprimer"
                                            >
                                              <Trash2 size={12} />
                                            </button>
                                          </>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div className="empty-state">
                            <Package size={25} />
                            <strong>Aucun résultat</strong>Modifiez vos filtres
                            ou ajoutez un nouvel élément.
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
          {modal && (
            <div className="modal-backdrop" onClick={() => setModal(false)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <h2>Ajouter un élément</h2>
                  <button
                    onClick={() => setModal(false)}
                    style={{ border: 0, background: "none" }}
                  >
                    <X size={18} />
                  </button>
                </div>
                <p>
                  Les informations seront conservées dans les données locales de
                  démonstration.
                </p>
                <div className="form-grid">
                  <div className="field full">
                    <label>Nom / Désignation</label>
                    <input
                      className="input"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Nom de l'élément"
                    />
                  </div>
                  <div className="field">
                    <label>
                      {section.includes("produit")
                        ? "Prix de vente (FCFA)"
                        : "Valeur / Montant"}
                    </label>
                    <input
                      className="input"
                      type="number"
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value)}
                      placeholder="10000"
                    />
                  </div>
                  <div className="field">
                    <label>Catégorie / Détail</label>
                    <input
                      className="input"
                      value={formDetail}
                      onChange={(e) => setFormDetail(e.target.value)}
                      placeholder="Catégorie"
                    />
                  </div>
                </div>
                <div className="modal-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => setModal(false)}
                  >
                    Annuler
                  </button>
                  <button className="btn btn-primary" onClick={create}>
                    Enregistrer
                  </button>
                </div>
              </div>
            </div>
          )}
          {selectedProduct && (
            <ProductDetailModal
              product={selectedProduct}
              isOpen={detailModalOpen}
              onClose={() => setDetailModalOpen(false)}
              onImport={() => {
                setDetailModalOpen(false);
                setImportModalOpen(true);
              }}
              isImported={state.importedProducts.some(
                (ip) => ip.productId === selectedProduct.id,
              )}
              isPublic={false}
            />
          )}
          {importModalOpen && selectedProduct && (
            <ImportProductModal
              product={selectedProduct}
              isOpen={importModalOpen}
              onClose={() => setImportModalOpen(false)}
              onConfirm={(
                sellerPrice,
                visible,
                customTitle,
                customDescription,
              ) => {
                const success = addImportedProduct(
                  selectedProduct.id,
                  selectedProduct.supplierId || "",
                  selectedProduct.supplier,
                  selectedProduct.cost,
                  sellerPrice,
                  customTitle,
                  customDescription,
                  visible
                );
                if (success) {
                  setState({
                    ...state,
                    importedProducts: [
                      ...state.importedProducts,
                      {
                        productId: selectedProduct.id,
                        supplierId: selectedProduct.supplierId || "",
                        supplierName: selectedProduct.supplier,
                        supplierCost: selectedProduct.cost,
                        sellerPrice,
                        customTitle,
                        customDescription,
                        visible,
                        importedAt: new Date().toISOString(),
                        syncStatus: "synced",
                      },
                    ],
                    products: [
                      ...state.products,
                      {
                        ...selectedProduct,
                        price: sellerPrice,
                      },
                    ],
                  });
                  toast("Produit ajouté avec succès à votre boutique");
                  setImportModalOpen(false);
                  setSelectedProduct(null);
                } else {
                  toast("Ce produit est déjà dans votre boutique");
                }
              }}
            />
          )}
          {productFormOpen && (
            <FournisseurProductForm
              product={selectedProduct || undefined}
              isOpen={productFormOpen}
              onClose={() => {
                setProductFormOpen(false);
                setSelectedProduct(null);
              }}
              onSave={(product, isDraft) => {
                const existingIndex = state.products.findIndex((p) => p.id === product.id);
                let updatedProducts;
                if (existingIndex >= 0) {
                  updatedProducts = [...state.products];
                  updatedProducts[existingIndex] = product;
                } else {
                  updatedProducts = [...state.products, product];
                }
                setState({ ...state, products: updatedProducts });
                toast(isDraft ? "Brouillon enregistré" : "Produit publié avec succès");
                setProductFormOpen(false);
                setSelectedProduct(null);
              }}
            />
          )}
          {distributionModalOpen && selectedEscrowOrder && (
            <DistributionDetailModal
              escrowAccount={state.escrowAccounts.find((e: any) => e.orderId === selectedEscrowOrder) || null}
              distributions={state.distributions}
              isOpen={distributionModalOpen}
              onClose={() => {
                setDistributionModalOpen(false);
                setSelectedEscrowOrder(null);
              }}
              onProcessPayment={handleProcessPayment}
            />
          )}
          {siteBuilderOpen && (
            <AffiliateSiteBuilder
              isOpen={siteBuilderOpen}
              onClose={() => setSiteBuilderOpen(false)}
              onSave={handleSaveAffiliateSite}
            />
          )}
        </div>
      </main>
    </div>
  );
}
function SupplierCatalogue({
  products,
  query,
  setQuery,
  categoryFilter,
  setCategoryFilter,
  supplierFilter,
  setSupplierFilter,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  selectedProduct,
  setSelectedProduct,
  setDetailModalOpen,
  setImportModalOpen,
  importedProducts,
}: {
  products: Product[];
  query: string;
  setQuery: (v: string) => void;
  categoryFilter: string;
  setCategoryFilter: (v: string) => void;
  supplierFilter: string;
  setSupplierFilter: (v: string) => void;
  priceRange: string;
  setPriceRange: (v: string) => void;
  sortBy: string;
  setSortBy: (v: string) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  setDetailModalOpen: (v: boolean) => void;
  setImportModalOpen: (v: boolean) => void;
  importedProducts: any[];
}) {
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const suppliers = Array.from(new Set(products.map((p) => p.supplier)));

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (query) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.supplier.toLowerCase().includes(query.toLowerCase()),
      );
    }

    if (categoryFilter !== "Toutes") {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    if (supplierFilter !== "Tous") {
      filtered = filtered.filter((p) => p.supplier === supplierFilter);
    }

    if (priceRange !== "Tous") {
      const [min, max] = priceRange.split("-").map(Number);
      filtered = filtered.filter((p) => p.cost >= min && p.cost <= max);
    }

    if (sortBy === "price-asc") {
      filtered = [...filtered].sort((a, b) => a.cost - b.cost);
    } else if (sortBy === "price-desc") {
      filtered = [...filtered].sort((a, b) => b.cost - a.cost);
    } else if (sortBy === "date") {
      filtered = [...filtered].sort((a, b) =>
        (b.publishedDate || "").localeCompare(a.publishedDate || ""),
      );
    }

    return filtered;
  }, [products, query, categoryFilter, supplierFilter, priceRange, sortBy]);

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setDetailModalOpen(true);
  };

  const handleImportProduct = (product: Product) => {
    setSelectedProduct(product);
    setImportModalOpen(true);
  };

  return (
    <>
      <div className="toolbar">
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
            className="input search-input"
            style={{ paddingLeft: 31 }}
            placeholder="Rechercher un produit..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="Toutes">Toutes catégories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={supplierFilter}
          onChange={(e) => setSupplierFilter(e.target.value)}
        >
          <option value="Tous">Tous fournisseurs</option>
          {suppliers.map((sup) => (
            <option key={sup} value={sup}>
              {sup}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
        >
          <option value="Tous">Tous prix</option>
          <option value="0-10000">0 - 10 000 FCFA</option>
          <option value="10000-20000">10 000 - 20 000 FCFA</option>
          <option value="20000-30000">20 000 - 30 000 FCFA</option>
          <option value="30000-999999">30 000+ FCFA</option>
        </select>
        <select
          className="select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="date">Date de publication</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
        </select>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setQuery("");
            setCategoryFilter("Toutes");
            setSupplierFilter("Tous");
            setPriceRange("Tous");
            setSortBy("date");
          }}
        >
          <Filter size={13} /> Réinitialiser
        </button>
        <span className="muted" style={{ fontSize: 11, marginLeft: "auto" }}>
          {filteredProducts.length} résultat(s)
        </span>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <Package size={25} />
          <strong>Aucun résultat</strong>
          Modifiez vos filtres pour voir plus de produits.
        </div>
      ) : (
        <div
          className="products-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showSupplierPrice={true}
              onView={handleViewProduct}
              onImport={handleImportProduct}
              isImported={importedProducts.some(
                (ip) => ip.productId === product.id,
              )}
            />
          ))}
        </div>
      )}
    </>
  );
}
function descriptionFor(role: Role, section: string) {
  const map: any = {
    dashboard: roles[role].description,
    "catalogue-fournisseurs":
      "Parcourez les références proposées par les fournisseurs et importez celles qui correspondent à votre boutique.",
    "mes-produits":
      "Gérez les produits disponibles dans votre catalogue et leur prix de vente.",
    commandes: "Consultez les commandes et faites évoluer leur statut.",
    sites:
      "Choisissez les programmes d’affiliation auxquels vous souhaitez accéder.",
    "mes-sites":
      "Retrouvez les sites dont l’accès a été confirmé après paiement.",
    missions:
      "Consultez les missions disponibles et acceptez les livraisons à prendre en charge.",
    commissions: "Suivez vos commissions générées, disponibles et en attente.",
  };
  return (
    map[section] ||
    `Consultez et gérez les informations de votre espace ${roles[role].label.toLowerCase()}.`
  );
}
function Dashboard({
  role,
  session,
  state,
  routerPush,
}: {
  role: Role;
  session: any;
  state: any;
  routerPush: (p: string) => void;
}) {
  const stats = statsByRole[role];
  const orders = state.orders.slice(0, 5);
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">
            {new Date().toLocaleDateString("fr-FR", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <h1>Bonjour, {session?.name?.split(" ")[0] || roles[role].label}</h1>
          <p>{roles[role].description}</p>
        </div>
        <span className="status success">Compte actif</span>
      </div>
      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "18px" }}>
        {stats.map((s: string[], i: number) => (
          <div
            className="stat-card"
            key={s[0]}
            style={{
              background: "white",
              borderRadius: "8px",
              padding: "12px",
              border: "1px solid #e7ebf1",
            }}
          >
            <span style={{ fontSize: "10px", color: "#64748b", marginBottom: 4, display: "block" }}>{s[0]}</span>
            <strong style={{ fontSize: "18px", fontWeight: "700", color: "#101d35", display: "block", marginBottom: 2 }}>{s[1]}</strong>
            <div className="stat-change" style={{ fontSize: "10px", color: s[2].includes("+") ? "#16a34a" : "#dc2626" }}>{s[2]}</div>
          </div>
        ))}
      </div>
      <div className="content-grid">
        <div className="panel">
          <div className="panel-head">
            <h3>
              {role === "livreur"
                ? "Missions récentes"
                : role === "affilie"
                  ? "Activité récente"
                  : role === "fournisseur"
                    ? "Dernières commandes reçues"
                    : "Commandes récentes"}
            </h3>
            <button
              className="btn btn-outline btn-sm"
              onClick={() =>
                routerPush(
                  `/${role}/${role === "livreur" ? "missions" : "commandes"}`,
                )
              }
            >
              Tout voir <ArrowUpRight size={13} />
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Référence</th>
                  <th>Produit / Client</th>
                  <th>Montant</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o: any) => (
                  <tr key={o.id}>
                    <td>
                      <strong>{o.id}</strong>
                    </td>
                    <td>
                      {o.items?.[0]?.productName || (o as any).product}
                      <br />
                      <span className="muted">{o.customerName || (o as any).customer}</span>
                    </td>
                    <td>{(o.totalAmount || (o as any).amount || 0).toLocaleString("fr-FR")} FCFA</td>
                    <td>
                      <span
                        className={`status ${o.status === "Livrée" ? "success" : o.status === "En préparation" ? "warning" : "info"}`}
                      >
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <div className="panel">
            <div className="panel-head">
              <h3>Accès rapides</h3>
            </div>
            <div className="panel-body" style={{ display: "grid", gap: 9 }}>
              {(role === "vendeur"
                ? [
                    ["Catalogue fournisseurs", "catalogue-fournisseurs"],
                    ["Gérer ma boutique", "ma-boutique"],
                    ["Voir mes produits", "mes-produits"],
                  ]
                : role === "affilie"
                  ? [
                      ["Découvrir les sites", "sites"],
                      ["Mes sites", "mes-sites"],
                      ["Suivre mes commissions", "commissions"],
                    ]
                  : role === "livreur"
                    ? [
                        ["Voir les missions", "missions"],
                        ["Mes livraisons", "livraisons"],
                        ["Mes revenus", "revenus"],
                      ]
                    : role === "admin"
                      ? [
                          ["Gérer les utilisateurs", "utilisateurs"],
                          ["Gérer les produits", "produits"],
                          ["Voir les transactions", "transactions"],
                        ]
                      : role === "client"
                        ? [
                            ["Découvrir la marketplace", "/marketplace"],
                            ["Tous les produits", "produits"],
                            ["Mes commandes", "commandes"],
                            ["Mes favoris", "favoris"],
                            ["Sites", "sites"],
                          ]
                        : [
                            ["Gérer mes produits", "produits"],
                            ["Commandes reçues", "commandes"],
                            ["Mes expéditions", "expeditions"],
                          ]
              ).map(([label, path]) => (
                <button
                  key={path}
                  className="btn btn-outline"
                  style={{ justifyContent: "space-between" }}
                  onClick={() =>
                    routerPush(path.startsWith("/") ? path : `/${role}/${path}`)
                  }
                >
                  {label}
                  <ArrowUpRight size={14} />
                </button>
              ))}
            </div>
          </div>
          <div className="panel">
            <div className="panel-head">
              <h3>État de votre compte</h3>
            </div>
            <div className="panel-body">
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <CheckCircle2 color="#16a34a" size={22} />
                <div>
                  <b style={{ fontSize: 12 }}>Compte opérationnel</b>
                  <p
                    className="muted"
                    style={{ fontSize: 11, margin: "4px 0" }}
                  >
                    Vos fonctionnalités de démonstration sont accessibles.
                  </p>
                </div>
              </div>
              <div
                style={{ height: 1, background: "#edf0f4", margin: "15px 0" }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11,
                }}
              >
                <span className="muted">Mode</span>
                <b>Simulation locale</b>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="panel">
        <div className="panel-head">
          <h3>Activité de la plateforme</h3>
          <span className="muted" style={{ fontSize: 10 }}>
            Données de démonstration
          </span>
        </div>
        <div className="panel-body">
          <div
            style={{ display: "flex", alignItems: "end", gap: 10, height: 105 }}
          >
            {[34, 48, 42, 68, 55, 78, 64, 90, 72, 96, 83, 100].map((v, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  background: i === 9 ? "#2563eb" : "#dbe6f6",
                  height: `${v}%`,
                  borderRadius: "4px 4px 0 0",
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 10,
              color: "#8a96a6",
              marginTop: 9,
            }}
          >
            <span>Juin</span>
            <span>Juillet</span>
            <span>Août</span>
            <span>Sept.</span>
            <span>Oct.</span>
            <span>Nov.</span>
          </div>
        </div>
      </div>
      <p className="muted" style={{ fontSize: 10 }}>
        Les indicateurs et graphiques sont simulés et enregistrés localement
        dans votre navigateur.
      </p>
    </>
  );
}
