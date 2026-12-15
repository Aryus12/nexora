'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import Brand from '@/components/Brand';
import { useApp } from '@/components/Providers';
import { products, Order, OrderStatus } from '@/lib/data';

export default function CartPage() {
  const { state, setState, toast } = useApp();
  const [address, setAddress] = useState('Cadjèhoun, Cotonou, Bénin');
  const [phone, setPhone] = useState('+229 01 00 00 00');
  const [method, setMethod] = useState('Paiement mobile simulé');
  const [done, setDone] = useState(false);
  const items = state.cart
    .map((x: any) => ({ ...products.find((p) => p.id === x.id), qty: x.qty || 1 }))
    .filter((x: any) => x.id);
  const total = items.reduce((s: number, p: any) => s + p.price * p.qty, 0);
  const update = (id: string, qty: number) =>
    setState({
      ...state,
      cart: qty < 1 ? state.cart.filter((x: any) => x.id !== id) : state.cart.map((x: any) => (x.id === id ? { ...x, qty } : x)),
    });

  const checkout = () => {
    if (!items.length) {
      toast('Votre panier est vide.');
      return;
    }
    if (!address.trim() || !phone.trim()) {
      toast('Veuillez renseigner une adresse et un téléphone.');
      return;
    }

    const orderItems = items.map((p: any) => ({
      productId: p.id,
      productName: p.name,
      productImage: p.images?.[0],
      category: p.category,
      quantity: p.qty,
      sellerPrice: p.price,
      supplierCost: p.cost,
      supplierId: p.supplierId || 'FOU-001',
      supplierName: p.supplier,
    }));

    const totalCost = items.reduce((s: number, p: any) => s + p.cost * p.qty, 0);
    const margin = total - totalCost;

    const order: Order = {
      id: `NX-${Date.now()}`,
      customerId: state.session?.id || 'CLI-001',
      customerName: state.session?.name || 'Client Démo',
      sellerId: 'VEN-001',
      sellerName: 'Nexora Store',
      items: orderItems,
      deliveryAddress: {
        fullName: state.session?.name || 'Client Démo',
        phone: phone,
        address: address,
        city: 'Cotonou',
        instructions: '',
      },
      totalAmount: total + 1500,
      totalCost,
      deliveryFee: 1500,
      margin,
      status: 'nouvelle' as OrderStatus,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      paymentStatus: 'payee',
      paymentDate: new Date().toISOString(),
      events: [
        {
          id: `EVT-${Date.now()}`,
          status: 'nouvelle' as OrderStatus,
          date: new Date().toISOString(),
          author: state.session?.name || 'Client Démo',
          authorRole: 'client',
          notes: 'Commande passée',
        },
      ],
      supplierNotified: false,
    };

    setState({
      ...state,
      orders: [order, ...state.orders],
      cart: [],
      transactions: [
        {
          id: `TRX-${Date.now()}`,
          label: `Paiement commande ${order.id}`,
          amount: total + 1500,
          status: 'Confirmée',
          date: new Date().toLocaleDateString('fr-FR'),
        },
        ...state.transactions,
      ],
    });
    setDone(true);
  };

  return (
    <>
      <header className="site-header">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Brand />
          <Link href="/marketplace" className="text-link">
            <ArrowLeft size={13} style={{ display: 'inline' }} /> Continuer mes achats
          </Link>
        </div>
      </header>
      <main className="container" style={{ padding: '42px 0 80px', maxWidth: 950 }}>
        {done ? (
          <div className="panel" style={{ padding: 45, textAlign: 'center' }}>
            <CheckCircle2 size={45} color="#16a34a" />
            <h1 style={{ fontSize: 27, margin: '16px 0 9px' }}>Commande confirmée</h1>
            <p className="muted">Votre commande de démonstration a été créée. Elle est maintenant visible dans votre espace client.</p>
            <Link className="btn btn-primary" href="/client/commandes" style={{ marginTop: 15 }}>
              Suivre ma commande
            </Link>
          </div>
        ) : (
          <>
            <span className="eyebrow">Votre sélection</span>
            <h1 style={{ fontSize: 32, margin: '8px 0 25px' }}>Mon panier</h1>
            {!items.length ? (
              <div className="panel empty-state">
                <ShoppingBag size={32} />
                <strong>Votre panier est vide</strong>
                Découvrez les produits de nos boutiques.
                <Link className="btn btn-primary" href="/marketplace" style={{ marginTop: 12 }}>
                  Voir la marketplace
                </Link>
              </div>
            ) : (
              <div className="content-grid" style={{ gridTemplateColumns: '1.3fr .8fr' }}>
                <div>
                  <div className="panel">
                    <div className="panel-head">
                      <h3>Produits ({items.length})</h3>
                    </div>
                    {items.map((p: any) => (
                      <div
                        key={p.id}
                        style={{ padding: 17, borderBottom: '1px solid #edf0f4', display: 'flex', alignItems: 'center', gap: 15 }}
                      >
                        <div className="product-img" style={{ height: 70, width: 75, borderRadius: 8, flexShrink: 0 }}>
                          {p.emoji}
                        </div>
                        <div style={{ flex: 1 }}>
                          <b>{p.name}</b>
                          <div className="muted" style={{ fontSize: 11, marginTop: 5 }}>
                            {p.shop}
                          </div>
                          <b style={{ display: 'block', marginTop: 7 }}>{p.price.toLocaleString('fr-FR')} FCFA</b>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <button className="btn btn-outline btn-sm" onClick={() => update(p.id, p.qty - 1)}>
                            <Minus size={12} />
                          </button>
                          <b>{p.qty}</b>
                          <button className="btn btn-outline btn-sm" onClick={() => update(p.id, p.qty + 1)}>
                            <Plus size={12} />
                          </button>
                          <button className="btn btn-outline btn-sm" onClick={() => update(p.id, 0)}>
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="panel">
                    <div className="panel-head">
                      <h3>Livraison</h3>
                    </div>
                    <div className="panel-body">
                      <div className="field" style={{ marginBottom: 13 }}>
                        <label>Adresse de livraison</label>
                        <input className="input" style={{ width: '100%' }} value={address} onChange={(e) => setAddress(e.target.value)} />
                      </div>
                      <div className="field">
                        <label>Téléphone</label>
                        <input className="input" style={{ width: '100%' }} value={phone} onChange={(e) => setPhone(e.target.value)} />
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="panel">
                    <div className="panel-head">
                      <h3>Récapitulatif</h3>
                    </div>
                    <div className="panel-body">
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                        <span className="muted">Sous-total</span>
                        <b>{total.toLocaleString('fr-FR')} FCFA</b>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                        <span className="muted">Livraison estimée</span>
                        <b>1 500 FCFA</b>
                      </div>
                      <hr style={{ border: 0, borderTop: '1px solid #edf0f4', margin: '17px 0' }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16 }}>
                        <b>Total</b>
                        <b>{(total + 1500).toLocaleString('fr-FR')} FCFA</b>
                      </div>
                      <div className="field" style={{ marginTop: 18 }}>
                        <label>Moyen de paiement</label>
                        <select className="select" style={{ width: '100%' }} value={method} onChange={(e) => setMethod(e.target.value)}>
                          <option>Paiement mobile simulé</option>
                          <option>Carte bancaire simulée</option>
                          <option>Paiement à la livraison (démo)</option>
                        </select>
                      </div>
                      <button className="btn btn-primary" style={{ width: '100%', marginTop: 18 }} onClick={checkout}>
                        Confirmer la commande
                      </button>
                      <p className="muted" style={{ fontSize: 10, lineHeight: 1.6, marginTop: 12 }}>
                        Simulation uniquement : aucun paiement réel ne sera débité. La commande sera créée dans les données locales.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
}
