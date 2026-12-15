'use client';

import Link from 'next/link';
import { 
  ShoppingCart, 
  Globe, 
  Lock, 
  MessageCircle, 
  Layers, 
  Package, 
  Store, 
  User, 
  Truck, 
  DollarSign,
  Menu,
  X,
  Star,
  ArrowRight,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Shield,
  TrendingUp,
  Database,
  CreditCard,
  BarChart3,
  Users,
  ArrowRight as ArrowRightIcon,
  Play,
  HelpCircle,
  Zap,
  Building2,
  Globe2,
  Heart,
  Award,
  CheckCheck,
  Minus,
  Plus,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Facebook
} from 'lucide-react';
import { useState } from 'react';
import { products } from '@/lib/data';

export default function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdown, setSolutionsDropdown] = useState(false);
  const [resourcesDropdown, setResourcesDropdown] = useState(false);
  const [mobileSolutionsDropdown, setMobileSolutionsDropdown] = useState(false);
  const [mobileResourcesDropdown, setMobileResourcesDropdown] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const featuredProducts = products.slice(0, 4);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Main Navigation Header - Shopify Style */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <span className="text-2xl font-bold font-manrope text-[#101D35] tracking-tight">
                NEXORA
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <div className="relative group">
                <button 
                  className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors flex items-center gap-1"
                  onClick={() => setSolutionsDropdown(!solutionsDropdown)}
                >
                  Solutions <ChevronDown size={16} />
                </button>
                {solutionsDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
                    <Link href="/fournisseur/dashboard" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Pour Fournisseurs
                    </Link>
                    <Link href="/vendeur/dashboard" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Pour Vendeurs
                    </Link>
                    <Link href="/client/dashboard" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Pour Clients
                    </Link>
                    <Link href="/livreur/dashboard" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Pour Livreurs
                    </Link>
                    <Link href="/affilie/dashboard" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Pour Affiliés
                    </Link>
                  </div>
                )}
              </div>
              <Link href="#pricing" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Tarifs
              </Link>
              <div className="relative group">
                <button 
                  className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors flex items-center gap-1"
                  onClick={() => setResourcesDropdown(!resourcesDropdown)}
                >
                  Ressources <ChevronDown size={16} />
                </button>
                {resourcesDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
                    <Link href="#help" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Centre d'aide
                    </Link>
                    <Link href="#docs" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Documentation
                    </Link>
                    <Link href="#blog" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Blog
                    </Link>
                    <Link href="#guides" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Guides
                    </Link>
                    <Link href="#community" className="block px-4 py-2 text-sm text-[#64748B] hover:bg-gray-50 hover:text-[#101D35]">
                      Communauté
                    </Link>
                  </div>
                )}
              </div>
              <a href="#enterprise" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Entreprise
              </a>
            </nav>

            {/* CTA Button */}
            <div className="flex items-center gap-4">
              <Link 
                href="/auth/login" 
                className="hidden sm:block text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors"
              >
                Connexion
              </Link>
              <Link 
                href="/auth/register"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[#2563EB] text-white text-sm font-semibold rounded hover:bg-[#1d4ed8] transition-colors"
              >
                Essai gratuit
              </Link>

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 text-[#64748B]"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4 px-4">
            <nav className="flex flex-col gap-4">
              <div>
                <button 
                  className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors flex items-center gap-1 w-full text-left"
                  onClick={() => setMobileSolutionsDropdown(!mobileSolutionsDropdown)}
                >
                  Solutions {mobileSolutionsDropdown ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {mobileSolutionsDropdown && (
                  <div className="ml-4 mt-2 space-y-2">
                    <Link href="/fournisseur/dashboard" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Pour Fournisseurs
                    </Link>
                    <Link href="/vendeur/dashboard" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Pour Vendeurs
                    </Link>
                    <Link href="/client/dashboard" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Pour Clients
                    </Link>
                    <Link href="/livreur/dashboard" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Pour Livreurs
                    </Link>
                    <Link href="/affilie/dashboard" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Pour Affiliés
                    </Link>
                  </div>
                )}
              </div>
              <Link href="#pricing" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Tarifs
              </Link>
              <div>
                <button 
                  className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors flex items-center gap-1 w-full text-left"
                  onClick={() => setMobileResourcesDropdown(!mobileResourcesDropdown)}
                >
                  Ressources {mobileResourcesDropdown ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {mobileResourcesDropdown && (
                  <div className="ml-4 mt-2 space-y-2">
                    <Link href="#help" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Centre d'aide
                    </Link>
                    <Link href="#docs" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Documentation
                    </Link>
                    <Link href="#blog" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Blog
                    </Link>
                    <Link href="#guides" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Guides
                    </Link>
                    <Link href="#community" className="block text-sm text-[#64748B] hover:text-[#101D35]">
                      Communauté
                    </Link>
                  </div>
                )}
              </div>
              <a href="#enterprise" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Entreprise
              </a>
              <Link href="/auth/login" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Connexion
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section - Shopify Style */}
      <section className="relative bg-white py-32 lg:py-48 overflow-hidden min-h-[600px]">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&h=1080&fit=crop"
            alt="NEXORA Marketplace"
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-manrope font-bold text-[#101D35] leading-tight mb-6">
              La plateforme de commerce multi-vendeurs
            </h1>
            <p className="text-lg sm:text-xl text-[#64748B] mb-10 max-w-2xl mx-auto leading-relaxed">
              Connectez fournisseurs, vendeurs et clients dans un écosystème innovant. Vendez en ligne et partout avec NEXORA.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/auth/register"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#2563EB] text-white font-semibold rounded hover:bg-[#1d4ed8] transition-colors text-center"
              >
                Commencer gratuitement
              </Link>
              <Link 
                href="/marketplace"
                className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-[#101D35] font-semibold rounded hover:bg-gray-50 transition-colors text-center"
              >
                Explorer la marketplace
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-[#64748B] mb-8 uppercase tracking-wider">
            Fiable pour des millions d'entreprises dans le monde
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-60">
            <span className="text-2xl font-bold text-[#101D35]">GlobalTech</span>
            <span className="text-2xl font-bold text-[#101D35]">ModaStyle</span>
            <span className="text-2xl font-bold text-[#101D35]">Home&Co</span>
            <span className="text-2xl font-bold text-[#101D35]">BeautyLab</span>
            <span className="text-2xl font-bold text-[#101D35]">DigitalSource</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#101D35] mb-2">10M+</div>
              <div className="text-sm text-[#64748B]">Utilisateurs actifs</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#101D35] mb-2">150+</div>
              <div className="text-sm text-[#64748B]">Pays</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#101D35] mb-2">$2B+</div>
              <div className="text-sm text-[#64748B]">Volume de ventes traité</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#101D35] mb-2">99,9%</div>
              <div className="text-sm text-[#64748B]">Disponibilité</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose NEXORA Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">
              Pourquoi choisir NEXORA ?
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Découvrez les avantages qui font de NEXORA la plateforme préférée pour le commerce multi-vendeurs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <Layers size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-[#101D35]">Écosystème de commerce unifié</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Tous les acteurs connectés sur une plateforme intégrée pour une collaboration transparente
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <Store size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-[#101D35]">Marketplace multi-vendeurs</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Accédez à des milliers de fournisseurs et vendeurs sur une marketplace unifiée
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <Package size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-[#101D35]">Réseau de fournisseurs intégré</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Connexion directe avec les fournisseurs pour l'approvisionnement et la gestion des stocks
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <ShoppingCart size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-[#101D35]">Gestion centralisée des commandes</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Traitement simplifié des commandes pour tous les acteurs
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <Lock size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-[#101D35]">Infrastructure de paiement sécurisée</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Traitement de paiement fiable et sécurisé avec plusieurs méthodes de paiement
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <Truck size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-[#101D35]">Gestion de livraison intégrée</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Système complet de suivi et de gestion des livraisons
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <DollarSign size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-[#101D35]">Opportunités d'affiliation</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Programme d'affiliation intégré pour la croissance des revenus
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-[#101D35]">Analytiques de croissance</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Analytiques complètes pour des décisions basées sur les données
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How NEXORA Works Section */}
      <section className="bg-[#F5F7FA] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">
              Comment fonctionne NEXORA
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Comprenez notre écosystème à travers deux circuits complémentaires
            </p>
          </div>

          {/* Commercial Circuit */}
          <div className="mb-16">
            <h3 className="text-xl font-semibold text-[#101D35] mb-8 text-center">Circuit Commercial</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#2563EB] rounded-full flex items-center justify-center mb-4">
                  <Package size={32} className="text-white" />
                </div>
                <h4 className="font-semibold text-[#101D35] mb-2">Fournisseur</h4>
                <p className="text-xs text-[#64748B]">Publier des produits</p>
              </div>
              <ArrowRight size={24} className="text-[#64748B] hidden md:block" />
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#2563EB] rounded-full flex items-center justify-center mb-4">
                  <Store size={32} className="text-white" />
                </div>
                <h4 className="font-semibold text-[#101D35] mb-2">Vendeur</h4>
                <p className="text-xs text-[#64748B]">Importer et fixer les prix</p>
              </div>
              <ArrowRight size={24} className="text-[#64748B] hidden md:block" />
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#2563EB] rounded-full flex items-center justify-center mb-4">
                  <User size={32} className="text-white" />
                </div>
                <h4 className="font-semibold text-[#101D35] mb-2">Client</h4>
                <p className="text-xs text-[#64748B]">Acheter des produits</p>
              </div>
              <ArrowRight size={24} className="text-[#64748B] hidden md:block" />
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#2563EB] rounded-full flex items-center justify-center mb-4">
                  <Truck size={32} className="text-white" />
                </div>
                <h4 className="font-semibold text-[#101D35] mb-2">Livreur</h4>
                <p className="text-xs text-[#64748B]">Livrer les commandes</p>
              </div>
            </div>
          </div>

          {/* Affiliate Circuit */}
          <div>
            <h3 className="text-xl font-semibold text-[#101D35] mb-8 text-center">Circuit d'Affiliation</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#13B8A6] rounded-full flex items-center justify-center mb-4">
                  <DollarSign size={32} className="text-white" />
                </div>
                <h4 className="font-semibold text-[#101D35] mb-2">Plateforme d'affiliation</h4>
                <p className="text-xs text-[#64748B]">Fournir des produits</p>
              </div>
              <ArrowRight size={24} className="text-[#64748B] hidden md:block" />
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#13B8A6] rounded-full flex items-center justify-center mb-4">
                  <User size={32} className="text-white" />
                </div>
                <h4 className="font-semibold text-[#101D35] mb-2">Affilié</h4>
                <p className="text-xs text-[#64748B]">Générer des liens</p>
              </div>
              <ArrowRight size={24} className="text-[#64748B] hidden md:block" />
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#13B8A6] rounded-full flex items-center justify-center mb-4">
                  <ShoppingCart size={32} className="text-white" />
                </div>
                <h4 className="font-semibold text-[#101D35] mb-2">Client</h4>
                <p className="text-xs text-[#64748B]">Cliquer et acheter</p>
              </div>
              <ArrowRight size={24} className="text-[#64748B] hidden md:block" />
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#13B8A6] rounded-full flex items-center justify-center mb-4">
                  <CheckCircle size={32} className="text-white" />
                </div>
                <h4 className="font-semibold text-[#101D35] mb-2">Commission</h4>
                <p className="text-xs text-[#64748B]">Gagner des revenus</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Platform Features Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">
              Fonctionnalités complètes de la plateforme
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour gérer votre entreprise sur une seule plateforme
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#F5F7FA] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#101D35] mb-4 flex items-center gap-2"><Store size={20} className="text-[#2563EB]" />Commerce</h3>
              <ul className="space-y-3"><li className="text-sm text-[#64748B]">Marketplace multi-vendeurs</li><li className="text-sm text-[#64748B]">Gestion de boutique en ligne</li><li className="text-sm text-[#64748B]">Gestion de catalogue produits</li><li className="text-sm text-[#64748B]">Gestion des catégories</li></ul>
            </div>
            <div className="bg-[#F5F7FA] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#101D35] mb-4 flex items-center gap-2"><Layers size={20} className="text-[#2563EB]" />Opérations</h3>
              <ul className="space-y-3"><li className="text-sm text-[#64748B]">Gestion des commandes</li><li className="text-sm text-[#64748B]">Gestion des stocks</li><li className="text-sm text-[#64748B]">Gestion des fournisseurs</li><li className="text-sm text-[#64748B]">Gestion des clients</li></ul>
            </div>
            <div className="bg-[#F5F7FA] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#101D35] mb-4 flex items-center gap-2"><CreditCard size={20} className="text-[#2563EB]" />Finance</h3>
              <ul className="space-y-3"><li className="text-sm text-[#64748B]">Gestion des paiements</li><li className="text-sm text-[#64748B]">Historique des transactions</li><li className="text-sm text-[#64748B]">Suivi des revenus</li><li className="text-sm text-[#64748B]">Gestion des commissions</li></ul>
            </div>
            <div className="bg-[#F5F7FA] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#101D35] mb-4 flex items-center gap-2"><Truck size={20} className="text-[#2563EB]" />Logistique</h3>
              <ul className="space-y-3"><li className="text-sm text-[#64748B]">Gestion des livraisons</li><li className="text-sm text-[#64748B]">Suivi des expéditions</li><li className="text-sm text-[#64748B]">Surveillance des statuts de livraison</li></ul>
            </div>
            <div className="bg-[#F5F7FA] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#101D35] mb-4 flex items-center gap-2"><TrendingUp size={20} className="text-[#2563EB]" />Marketing</h3>
              <ul className="space-y-3"><li className="text-sm text-[#64748B]">Gestion des affiliés</li><li className="text-sm text-[#64748B]">Liens promotionnels</li><li className="text-sm text-[#64748B]">Analytiques de performance</li></ul>
            </div>
            <div className="bg-[#F5F7FA] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#101D35] mb-4 flex items-center gap-2"><BarChart3 size={20} className="text-[#2563EB]" />Analytiques</h3>
              <ul className="space-y-3"><li className="text-sm text-[#64748B]">Analytiques de croissance</li><li className="text-sm text-[#64748B]">Rapports de ventes</li><li className="text-sm text-[#64748B]">Informations clients</li></ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-[#F5F7FA] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">
              Produits en vedette
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Découvrez une sélection de produits de qualité à des prix compétitifs.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => {
              const productImages = [
                'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop'
              ];
              return (
                <Link 
                  key={product.id}
                  href={`/marketplace/products/${product.id}`}
                  className="group"
                >
                  <div className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="aspect-square bg-gray-100 overflow-hidden relative">
                      <img
                        src={productImages[index]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-[#101D35] opacity-0 group-hover:opacity-100 transition-opacity">
                        Nouveau
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold text-[#101D35] mb-2 group-hover:text-[#2563EB] transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={12} 
                            className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} 
                          />
                        ))}
                        <span className="text-xs text-[#64748B] ml-1">({[128, 95, 142, 87][index]})</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-[#101D35]">
                          {product.price.toLocaleString('fr-FR')} FCFA
                        </span>
                        <span className="text-sm text-[#64748B] line-through">
                          {Math.round(product.price * 1.25).toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/marketplace" className="inline-flex items-center gap-2 text-[#2563EB] font-semibold hover:underline">
              Voir tous les produits <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* NEXORA Pricing Section */}
      <section id="pricing" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">
              Tarifs NEXORA
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Choisissez le plan qui correspond à vos besoins
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-[#101D35] mb-2">GRATUIT</h3>
              <p className="text-sm text-[#64748B] mb-6">Pour découvrir la plateforme</p>
              <div className="mb-6"><span className="text-3xl font-bold text-[#101D35]">0€</span><span className="text-sm text-[#64748B]">/mois</span></div>
              <ul className="space-y-3 mb-8"><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Accès marketplace de base</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Jusqu'à 10 produits</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Support standard</li></ul>
              <Link href="/auth/register" className="block w-full text-center px-6 py-3 border border-[#2563EB] text-[#2563EB] font-semibold rounded hover:bg-[#2563EB] hover:text-white transition-colors">Commencer</Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-[#101D35] mb-2">DÉBUTANT</h3>
              <p className="text-sm text-[#64748B] mb-6">Pour petits vendeurs</p>
              <div className="mb-6"><span className="text-3xl font-bold text-[#101D35]">29€</span><span className="text-sm text-[#64748B]">/mois</span></div>
              <ul className="space-y-3 mb-8"><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Accès marketplace complet</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Jusqu'à 100 produits</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Support prioritaire</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Analytiques de base</li></ul>
              <Link href="/auth/register" className="block w-full text-center px-6 py-3 bg-[#2563EB] text-white font-semibold rounded hover:bg-[#1d4ed8] transition-colors">Commencer</Link>
            </div>
            <div className="bg-white border-2 border-[#2563EB] rounded-lg p-8 hover:shadow-lg transition-shadow relative">
              <div className="absolute top-0 right-0 bg-[#2563EB] text-white text-xs font-semibold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAIRE</div>
              <h3 className="text-xl font-semibold text-[#101D35] mb-2">PROFESSIONNEL</h3>
              <p className="text-sm text-[#64748B] mb-6">Pour entreprises en croissance</p>
              <div className="mb-6"><span className="text-3xl font-bold text-[#101D35]">99€</span><span className="text-sm text-[#64748B]">/mois</span></div>
              <ul className="space-y-3 mb-8"><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Produits illimités</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Analytiques avancées</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Support 24/7</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Accès API</li></ul>
              <Link href="/auth/register" className="block w-full text-center px-6 py-3 bg-[#2563EB] text-white font-semibold rounded hover:bg-[#1d4ed8] transition-colors">Commencer</Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-[#101D35] mb-2">ENTREPRISE</h3>
              <p className="text-sm text-[#64748B] mb-6">Pour grandes organisations</p>
              <div className="mb-6"><span className="text-3xl font-bold text-[#101D35]">Sur mesure</span></div>
              <ul className="space-y-3 mb-8"><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Tout en Professionnel</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Intégrations personnalisées</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Support dédié</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Garantie SLA</li></ul>
              <Link href="#contact" className="block w-full text-center px-6 py-3 border border-[#2563EB] text-[#2563EB] font-semibold rounded hover:bg-[#2563EB] hover:text-white transition-colors">Nous contacter</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Explore the NEXORA Ecosystem Section */}
      <section id="apropos" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">
              Explorez l'écosystème NEXORA
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Découvrez comment chaque rôle bénéficie de notre plateforme intégrée
            </p>
          </div>

          <div className="space-y-12">
            <div className="bg-[#F5F7FA] rounded-lg p-8">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-16 h-16 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0"><Package size={32} className="text-white" /></div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-[#101D35] mb-4">Fournisseurs</h3>
                  <ul className="space-y-2 mb-6"><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Publier des produits</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Gérer les stocks</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Recevoir des commandes</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Connecter avec les vendeurs</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Suivre les ventes et paiements</li></ul>
                  <Link href="/fournisseur/dashboard" className="inline-flex items-center gap-2 text-[#2563EB] font-semibold hover:underline">En savoir plus <ArrowRight size={16} /></Link>
                </div>
              </div>
            </div>
            <div className="bg-[#F5F7FA] rounded-lg p-8">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-16 h-16 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0"><Store size={32} className="text-white" /></div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-[#101D35] mb-4">Vendeurs</h3>
                  <ul className="space-y-2 mb-6"><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Accéder aux catalogues fournisseurs</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Sélectionner des produits</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Fixer les marges</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Créer une boutique en ligne</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Gérer les commandes clients</li></ul>
                  <Link href="/vendeur/dashboard" className="inline-flex items-center gap-2 text-[#2563EB] font-semibold hover:underline">En savoir plus <ArrowRight size={16} /></Link>
                </div>
              </div>
            </div>
            <div className="bg-[#F5F7FA] rounded-lg p-8">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-16 h-16 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0"><User size={32} className="text-white" /></div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-[#101D35] mb-4">Clients</h3>
                  <ul className="space-y-2 mb-6"><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Découvrir des produits</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Comparer les prix</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Acheter en toute sécurité</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Suivre les commandes</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Noter les achats</li></ul>
                  <Link href="/client/dashboard" className="inline-flex items-center gap-2 text-[#2563EB] font-semibold hover:underline">En savoir plus <ArrowRight size={16} /></Link>
                </div>
              </div>
            </div>
            <div className="bg-[#F5F7FA] rounded-lg p-8">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-16 h-16 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0"><Truck size={32} className="text-white" /></div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-[#101D35] mb-4">Livreurs</h3>
                  <ul className="space-y-2 mb-6"><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Accéder aux missions de livraison</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Accepter les demandes</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Suivre les colis</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Gérer les statuts</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Surveiller les revenus</li></ul>
                  <Link href="/livreur/dashboard" className="inline-flex items-center gap-2 text-[#2563EB] font-semibold hover:underline">En savoir plus <ArrowRight size={16} /></Link>
                </div>
              </div>
            </div>
            <div className="bg-[#F5F7FA] rounded-lg p-8">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-16 h-16 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0"><DollarSign size={32} className="text-white" /></div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-[#101D35] mb-4">Affiliés</h3>
                  <ul className="space-y-2 mb-6"><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Explorer les plateformes</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Accéder aux catalogues</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Générer des liens promotionnels</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Suivre les clics et conversions</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><CheckCircle size={16} className="text-[#2563EB]" />Surveiller les commissions</li></ul>
                  <Link href="/affilie/dashboard" className="inline-flex items-center gap-2 text-[#2563EB] font-semibold hover:underline">En savoir plus <ArrowRight size={16} /></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Businesses Trust NEXORA Section */}
      <section className="bg-[#F5F7FA] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">Pourquoi les entreprises font confiance à NEXORA</h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">Sécurité, fiabilité et évolutivité sur lesquelles vous pouvez compter</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg"><div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4"><Shield size={24} className="text-[#2563EB]" /></div><h3 className="text-lg font-semibold text-[#101D35] mb-2">Transactions sécurisées</h3><p className="text-sm text-[#64748B]">Chiffrement de bout en bout et traitement de paiement sécurisé</p></div>
            <div className="bg-white p-8 rounded-lg"><div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4"><Database size={24} className="text-[#2563EB]" /></div><h3 className="text-lg font-semibold text-[#101D35] mb-2">Protection des données</h3><p className="text-sm text-[#64748B]">Vos données sont protégées avec une sécurité de niveau industriel</p></div>
            <div className="bg-white p-8 rounded-lg"><div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4"><TrendingUp size={24} className="text-[#2563EB]" /></div><h3 className="text-lg font-semibold text-[#101D35] mb-2">Évolutivité commerciale</h3><p className="text-sm text-[#64748B]">Faites croître votre entreprise sans limitations techniques</p></div>
            <div className="bg-white p-8 rounded-lg"><div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4"><Layers size={24} className="text-[#2563EB]" /></div><h3 className="text-lg font-semibold text-[#101D35] mb-2">Écosystème intégré</h3><p className="text-sm text-[#64748B]">Tous les outils sur une plateforme pour des opérations transparentes</p></div>
            <div className="bg-white p-8 rounded-lg"><div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4"><MessageCircle size={24} className="text-[#2563EB]" /></div><h3 className="text-lg font-semibold text-[#101D35] mb-2">Support client</h3><p className="text-sm text-[#64748B]">Équipe de support dédiée disponible 24/7</p></div>
            <div className="bg-white p-8 rounded-lg"><div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4"><Building2 size={24} className="text-[#2563EB]" /></div><h3 className="text-lg font-semibold text-[#101D35] mb-2">Infrastructure fiable</h3><p className="text-sm text-[#64748B]">99,9% de disponibilité avec serveurs de niveau entreprise</p></div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">Questions fréquentes</h2>
            <p className="text-[#64748B]">Trouvez des réponses aux questions courantes sur NEXORA</p>
          </div>
          <div className="space-y-4">
            {[
              { q: "Qu'est-ce que NEXORA ?", a: "NEXORA est une plateforme de marketplace multi-vendeurs qui connecte fournisseurs, vendeurs, clients, livreurs et affiliés dans un écosystème intégré." },
              { q: "Comment fonctionne NEXORA ?", a: "NEXORA fonctionne à travers deux circuits complémentaires : un circuit commercial (Fournisseur → Vendeur → Client → Livreur) et un circuit d'affiliation (Plateforme d'affiliation → Affilié → Client → Commission)." },
              { q: "Comment devenir fournisseur ?", a: "Inscrivez-vous en tant que fournisseur sur NEXORA, publiez vos produits et connectez-vous avec les vendeurs qui importeront et vendront vos produits." },
              { q: "Puis-je vendre sans stock ?", a: "Oui ! En tant que vendeur, vous pouvez importer des produits des fournisseurs sans stock. Vous fixez vos propres prix et vendez directement aux clients." },
              { q: "Comment créer ma boutique ?", a: "Inscrivez-vous en tant que vendeur, importez des produits des catalogues fournisseurs, personnalisez votre boutique et commencez à vendre immédiatement." },
              { q: "Comment fonctionne le programme d'affiliation ?", a: "Les affiliés génèrent des liens promotionnels pour les produits. Lorsque les clients achètent via ces liens, les affiliés gagnent des commissions sur chaque vente." },
              { q: "Comment devenir livreur ?", a: "Inscrivez-vous en tant que livreur, acceptez les demandes de livraison dans votre région et gagnez de l'argent pour chaque livraison réussie." },
              { q: "Quels modes de paiement ?", a: "NEXORA supporte les cartes de crédit, portefeuilles numériques, virements bancaires et mobile money selon votre région." },
              { q: "NEXORA est-il disponible internationalement ?", a: "Oui, NEXORA est disponible dans plusieurs pays avec des modes de paiement et options de livraison localisés." },
              { q: "Comment contacter le support ?", a: "Vous pouvez contacter notre équipe de support via le Centre d'aide, email ou chat en direct disponible dans votre tableau de bord." }
            ].map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg">
                <button className="w-full px-6 py-4 flex items-center justify-between text-left" onClick={() => toggleFaq(index)}>
                  <span className="font-semibold text-[#101D35]">{item.q}</span>
                  {openFaq === index ? <ChevronUp size={20} className="text-[#64748B]" /> : <ChevronDown size={20} className="text-[#64748B]" />}
                </button>
                {openFaq === index && <div className="px-6 pb-4"><p className="text-sm text-[#64748B]">{item.a}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources and Insights Section */}
      <section id="blog" className="bg-[#F5F7FA] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">Ressources et informations</h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">Guides, articles et ressources pour vous aider à réussir</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200"><img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop" alt="Guide" className="w-full h-full object-cover" /></div>
              <div className="p-6"><span className="text-xs font-semibold text-[#2563EB] uppercase tracking-wider">Guide Business</span><h3 className="text-lg font-semibold text-[#101D35] mt-2 mb-3">Comment commencer à vendre sur NEXORA</h3><p className="text-sm text-[#64748B] mb-4">Un guide complet pour lancer votre boutique et atteindre vos premiers clients.</p><Link href="#" className="inline-flex items-center gap-2 text-[#2563EB] font-semibold text-sm hover:underline">Lire plus <ArrowRight size={14} /></Link></div>
            </div>
            <div className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200"><img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=225&fit=crop" alt="Vendeur" className="w-full h-full object-cover" /></div>
              <div className="p-6"><span className="text-xs font-semibold text-[#2563EB] uppercase tracking-wider">Ressources Vendeur</span><h3 className="text-lg font-semibold text-[#101D35] mt-2 mb-3">Stratégies d'approvisionnement</h3><p className="text-sm text-[#64748B] mb-4">Apprenez à trouver les meilleurs fournisseurs et négocier des conditions favorables.</p><Link href="#" className="inline-flex items-center gap-2 text-[#2563EB] font-semibold text-sm hover:underline">Lire plus <ArrowRight size={14} /></Link></div>
            </div>
            <div className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200"><img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop" alt="Affiliation" className="w-full h-full object-cover" /></div>
              <div className="p-6"><span className="text-xs font-semibold text-[#2563EB] uppercase tracking-wider">Marketing d'affiliation</span><h3 className="text-lg font-semibold text-[#101D35] mt-2 mb-3">Maximisez vos revenus d'affiliation</h3><p className="text-sm text-[#64748B] mb-4">Conseils et stratégies pour augmenter les conversions et gagner plus de commissions.</p><Link href="#" className="inline-flex items-center gap-2 text-[#2563EB] font-semibold text-sm hover:underline">Lire plus <ArrowRight size={14} /></Link></div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action Section */}
      <section className="bg-[#101D35] py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-white mb-6">Votre entreprise. Vos opportunités. Une plateforme.</h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto">Rejoignez l'écosystème NEXORA et découvrez de nouvelles opportunités pour vendre, grandir, livrer et gagner.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register" className="inline-flex items-center justify-center px-8 py-4 bg-[#2563EB] text-white font-semibold rounded hover:bg-[#1d4ed8] transition-colors">Commencer</Link>
            <Link href="/marketplace" className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded hover:bg-white/10 transition-colors">Explorer la Marketplace</Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-[#F5F7FA] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">Apprécié par les entreprises du monde entier</h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">Découvrez ce que nos clients disent de NEXORA</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="flex items-center gap-1 mb-4">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}</div>
              <p className="text-[#64748B] mb-6 leading-relaxed">"NEXORA a transformé notre entreprise. Nous sommes passés de ventes locales à des ventes dans 15 pays en 6 mois. La plateforme est incroyablement intuitive."</p>
              <div className="flex items-center gap-4"><div className="w-12 h-12 bg-[#2563EB]/10 rounded-full flex items-center justify-center"><span className="text-[#2563EB] font-semibold">AK</span></div><div><div className="font-semibold text-[#101D35]">Amara Kone</div><div className="text-sm text-[#64748B]">CEO, ModaStyle</div></div></div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="flex items-center gap-1 mb-4">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}</div>
              <p className="text-[#64748B] mb-6 leading-relaxed">"L'approche écosystème est brillante. En tant que fournisseur, je peux atteindre des milliers de vendeurs instantanément. C'est un changement de jeu pour notre industrie."</p>
              <div className="flex items-center gap-4"><div className="w-12 h-12 bg-[#2563EB]/10 rounded-full flex items-center justify-center"><span className="text-[#2563EB] font-semibold">MB</span></div><div><div className="font-semibold text-[#101D35]">Mohamed Bakari</div><div className="text-sm text-[#64748B]">Directeur, GlobalTech</div></div></div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="flex items-center gap-1 mb-4">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}</div>
              <p className="text-[#64748B] mb-6 leading-relaxed">"Lancer mon activité de livraison a été facile avec NEXORA. L'intégration avec leur plateforme est transparente, et j'ai doublé mes revenus."</p>
              <div className="flex items-center gap-4"><div className="w-12 h-12 bg-[#2563EB]/10 rounded-full flex items-center justify-center"><span className="text-[#2563EB] font-semibold">SD</span></div><div><div className="font-semibold text-[#101D35]">Sara Diallo</div><div className="text-sm text-[#64748B]">Fondatrice, FastDelivery</div></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#101D35] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-white mb-6">Lancez votre entreprise aujourd'hui</h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto">Essayez NEXORA gratuitement et explorez tous les outils et services dont vous avez besoin pour démarrer, gérer et développer votre entreprise.</p>
          <Link href="/auth/register" className="inline-flex items-center justify-center px-8 py-4 bg-[#2563EB] text-white font-semibold rounded hover:bg-[#1d4ed8] transition-colors">Essai gratuit</Link>
        </div>
      </section>

      {/* Footer - Enhanced */}
      <footer className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
            <div><h4 className="font-semibold text-[#101D35] mb-4">ENTREPRISE</h4><ul className="space-y-3"><li><Link href="/a-propos" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">À propos de NEXORA</Link></li><li><Link href="#" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Carrières</Link></li><li><Link href="#" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Presse et Médias</Link></li><li><Link href="#" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Investisseurs</Link></li></ul></div>
            <div><h4 className="font-semibold text-[#101D35] mb-4">PLATEFORME</h4><ul className="space-y-3"><li><Link href="/marketplace" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Marketplace</Link></li><li><Link href="/fournisseur/dashboard" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Fournisseurs</Link></li><li><Link href="/vendeur/dashboard" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Vendeurs</Link></li><li><Link href="/client/dashboard" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Clients</Link></li><li><Link href="/livreur/dashboard" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Livraison</Link></li><li><Link href="/affilie/dashboard" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Affiliés</Link></li></ul></div>
            <div><h4 className="font-semibold text-[#101D35] mb-4">RESSOURCES</h4><ul className="space-y-3"><li><Link href="#help" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Centre d'aide</Link></li><li><Link href="#docs" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Documentation</Link></li><li><Link href="#blog" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Blog</Link></li><li><Link href="#guides" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Guides</Link></li><li><Link href="#community" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Communauté</Link></li><li><Link href="/contact" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Contact</Link></li></ul></div>
            <div><h4 className="font-semibold text-[#101D35] mb-4">DÉVELOPPEURS</h4><ul className="space-y-3"><li><Link href="#" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">API</Link></li><li><Link href="#" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Documentation</Link></li><li><Link href="#" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Intégrations</Link></li></ul></div>
            <div><h4 className="font-semibold text-[#101D35] mb-4">LÉGAL</h4><ul className="space-y-3"><li><Link href="/conditions-generales" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Conditions d'utilisation</Link></li><li><Link href="/confidentialite" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Politique de confidentialité</Link></li><li><Link href="#" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">Politique de cookies</Link></li></ul></div>
            <div><h4 className="font-semibold text-[#101D35] mb-4">CONTACT</h4><ul className="space-y-3"><li className="flex items-center gap-2 text-sm text-[#64748B]"><Mail size={16} /> support@nexora.com</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><Phone size={16} /> +229 01 00 00 00</li><li className="flex items-center gap-2 text-sm text-[#64748B]"><MapPin size={16} /> Cotonou, Bénin</li></ul></div>
          </div>
          <div className="border-t border-gray-200 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <span className="text-sm text-[#64748B]">© 2026 NEXORA. Tous droits réservés.</span>
              <div className="flex gap-4"><a href="#" className="text-[#64748B] hover:text-[#101D35] transition-colors"><Twitter size={20} /></a><a href="#" className="text-[#64748B] hover:text-[#101D35] transition-colors"><Facebook size={20} /></a><a href="#" className="text-[#64748B] hover:text-[#101D35] transition-colors"><Linkedin size={20} /></a><a href="#" className="text-[#64748B] hover:text-[#101D35] transition-colors"><Instagram size={20} /></a></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
