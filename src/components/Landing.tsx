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
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';
import { products } from '@/lib/data';

export default function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const featuredProducts = products.slice(0, 4);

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
              <Link href="/" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Solutions
              </Link>
              <Link href="/marketplace" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Pricing
              </Link>
              <Link href="/marketplace" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Resources
              </Link>
              <a href="#apropos" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Enterprise
              </a>
            </nav>

            {/* CTA Button */}
            <div className="flex items-center gap-4">
              <Link 
                href="/auth/login" 
                className="hidden sm:block text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors"
              >
                Log in
              </Link>
              <Link 
                href="/auth/register"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[#2563EB] text-white text-sm font-semibold rounded hover:bg-[#1d4ed8] transition-colors"
              >
                Start free trial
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
              <Link href="/" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Solutions
              </Link>
              <Link href="/marketplace" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Pricing
              </Link>
              <Link href="/marketplace" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Resources
              </Link>
              <a href="#apropos" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Enterprise
              </a>
              <Link href="/auth/login" className="text-sm font-medium text-[#64748B] hover:text-[#101D35] transition-colors">
                Log in
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section - Shopify Style */}
      <section className="bg-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-manrope font-bold text-[#101D35] leading-tight mb-6">
              The global commerce platform
            </h1>
            <p className="text-lg sm:text-xl text-[#64748B] mb-10 max-w-2xl mx-auto leading-relaxed">
              Build your business with NEXORA to sell online, offline, and everywhere in between.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/auth/register"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#2563EB] text-white font-semibold rounded hover:bg-[#1d4ed8] transition-colors text-center"
              >
                Start free trial
              </Link>
              <Link 
                href="/marketplace"
                className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-[#101D35] font-semibold rounded hover:bg-gray-50 transition-colors text-center"
              >
                Explore marketplace
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-[#64748B] mb-8 uppercase tracking-wider">
            Trusted by millions of businesses worldwide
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
              <div className="text-sm text-[#64748B]">Active users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#101D35] mb-2">150+</div>
              <div className="text-sm text-[#64748B]">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#101D35] mb-2">$2B+</div>
              <div className="text-sm text-[#64748B]">GMV processed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#101D35] mb-2">99.9%</div>
              <div className="text-sm text-[#64748B]">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <Globe size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-xl font-semibold text-[#101D35]">Sell everywhere</h3>
              <p className="text-[#64748B] leading-relaxed">
                One platform to sell products to anyone, anywhere—in person with Point of Sale and online through your website, social media, and online marketplaces.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <Lock size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-xl font-semibold text-[#101D35]">Secure payments</h3>
              <p className="text-[#64748B] leading-relaxed">
                Accept payments from credit cards, digital wallets, and more. NEXORA Payments is built for reliability and security.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                <Layers size={24} className="text-[#2563EB]" />
              </div>
              <h3 className="text-xl font-semibold text-[#101D35]">Complete platform</h3>
              <p className="text-[#64748B] leading-relaxed">
                Connect suppliers, sellers, customers, delivery partners, and affiliates in one innovative ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-[#F5F7FA] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">
              Featured products
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Discover a selection of quality products at competitive prices.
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
                        New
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
              View all products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section id="apropos" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">
              One platform, endless opportunities
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Join our complete ecosystem and grow your business
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="text-center p-6 hover:bg-gray-50 rounded-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#2563EB]/10 rounded-full flex items-center justify-center group-hover:bg-[#2563EB]/20 transition-colors">
                <Package size={32} className="text-[#2563EB]" />
              </div>
              <h3 className="font-semibold text-[#101D35] mb-2">Suppliers</h3>
              <p className="text-sm text-[#64748B]">
                Import products and grow your network
              </p>
            </div>
            <div className="text-center p-6 hover:bg-gray-50 rounded-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#2563EB]/10 rounded-full flex items-center justify-center group-hover:bg-[#2563EB]/20 transition-colors">
                <Store size={32} className="text-[#2563EB]" />
              </div>
              <h3 className="font-semibold text-[#101D35] mb-2">Sellers</h3>
              <p className="text-sm text-[#64748B]">
                Create your store and sell products
              </p>
            </div>
            <div className="text-center p-6 hover:bg-gray-50 rounded-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#2563EB]/10 rounded-full flex items-center justify-center group-hover:bg-[#2563EB]/20 transition-colors">
                <User size={32} className="text-[#2563EB]" />
              </div>
              <h3 className="font-semibold text-[#101D35] mb-2">Customers</h3>
              <p className="text-sm text-[#64748B]">
                Shop with confidence
              </p>
            </div>
            <div className="text-center p-6 hover:bg-gray-50 rounded-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#2563EB]/10 rounded-full flex items-center justify-center group-hover:bg-[#2563EB]/20 transition-colors">
                <Truck size={32} className="text-[#2563EB]" />
              </div>
              <h3 className="font-semibold text-[#101D35] mb-2">Delivery</h3>
              <p className="text-sm text-[#64748B]">
                Grow your delivery business
              </p>
            </div>
            <div className="text-center p-6 hover:bg-gray-50 rounded-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#2563EB]/10 rounded-full flex items-center justify-center group-hover:bg-[#2563EB]/20 transition-colors">
                <DollarSign size={32} className="text-[#2563EB]" />
              </div>
              <h3 className="font-semibold text-[#101D35] mb-2">Affiliates</h3>
              <p className="text-sm text-[#64748B]">
                Earn commissions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-[#F5F7FA] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-[#101D35] mb-4">
              Loved by businesses worldwide
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              See what our customers have to say about NEXORA
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-[#64748B] mb-6 leading-relaxed">
                "NEXORA transformed our business. We went from local sales to selling in 15 countries within 6 months. The platform is incredibly intuitive."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#2563EB]/10 rounded-full flex items-center justify-center">
                  <span className="text-[#2563EB] font-semibold">AK</span>
                </div>
                <div>
                  <div className="font-semibold text-[#101D35]">Amara Kone</div>
                  <div className="text-sm text-[#64748B]">CEO, ModaStyle</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-[#64748B] mb-6 leading-relaxed">
                "The ecosystem approach is brilliant. As a supplier, I can reach thousands of sellers instantly. It's a game-changer for our industry."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#2563EB]/10 rounded-full flex items-center justify-center">
                  <span className="text-[#2563EB] font-semibold">MB</span>
                </div>
                <div>
                  <div className="font-semibold text-[#101D35]">Mohamed Bakari</div>
                  <div className="text-sm text-[#64748B]">Director, GlobalTech</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-[#64748B] mb-6 leading-relaxed">
                "Starting my delivery business was easy with NEXORA. The integration with their platform is seamless, and I've doubled my revenue."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#2563EB]/10 rounded-full flex items-center justify-center">
                  <span className="text-[#2563EB] font-semibold">SD</span>
                </div>
                <div>
                  <div className="font-semibold text-[#101D35]">Sara Diallo</div>
                  <div className="text-sm text-[#64748B]">Founder, FastDelivery</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#101D35] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-white mb-6">
            Start your business today
          </h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto">
            Try NEXORA for free, and explore all the tools and services you need to start, run, and grow your business.
          </p>
          <Link 
            href="/auth/register"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#2563EB] text-white font-semibold rounded hover:bg-[#1d4ed8] transition-colors"
          >
            Start free trial
          </Link>
        </div>
      </section>

      {/* Footer - Shopify Style */}
      <footer className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div>
              <h4 className="font-semibold text-[#101D35] mb-4">NEXORA</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/press" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Press and Media
                  </Link>
                </li>
                <li>
                  <Link href="/investors" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Investors
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[#101D35] mb-4">Support</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/help" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/community" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Community
                  </Link>
                </li>
                <li>
                  <Link href="/partners" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Partners
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[#101D35] mb-4">Developers</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/api" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    API
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/integrations" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Integrations
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[#101D35] mb-4">Products</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/marketplace" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Marketplace
                  </Link>
                </li>
                <li>
                  <Link href="/payments" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Payments
                  </Link>
                </li>
                <li>
                  <Link href="/shipping" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Shipping
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[#101D35] mb-4">Global</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/africa" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Africa
                  </Link>
                </li>
                <li>
                  <Link href="/europe" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Europe
                  </Link>
                </li>
                <li>
                  <Link href="/americas" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                    Americas
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-sm text-[#64748B]">
              © 2026 NEXORA. All rights reserved.
            </span>
            <div className="flex gap-6">
              <Link href="/terms" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                Terms of Service
              </Link>
              <Link href="/privacy" className="text-sm text-[#64748B] hover:text-[#101D35] transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
