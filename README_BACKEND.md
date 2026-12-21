# NEXORA - Spécifications Backend Complètes

## Introduction

NEXORA est une plateforme de commerce électronique multi-acteurs qui connecte 6 types d'utilisateurs : Clients, Vendeurs, Fournisseurs, Livreurs, Affiliés et Administrateurs. Ce document spécifie en détail toutes les fonctionnalités que le backend doit implémenter.

---

## 1. Gestion des Utilisateurs et Authentification

### 1.1 Inscription et Connexion

**Backend doit :**
- Créer des comptes utilisateurs avec 6 rôles différents
- Hacher les mots de passe (bcrypt ou Argon2)
- Générer des tokens JWT pour l'authentification
- Gérer les sessions avec expiration configurable
- Envoyer emails de confirmation (optionnel en démo)
- Permettre la réinitialisation de mot de passe

**Endpoints requis :**
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh-token
POST /api/auth/forgot-password
POST /api/auth/reset-password
GET /api/auth/me (profil connecté)
```

**Validation :**
- Email unique par rôle
- Mot de passe minimum 8 caractères
- Validation de format email
- Protection contre le brute force (rate limiting)

### 1.2 Gestion des Profils

**Backend doit :**
- Permettre la mise à jour du profil (nom, email, téléphone)
- Gérer les adresses de livraison (CRUD)
- Permettre l'upload d'avatar
- Stocker les préférences utilisateur
- Gérer le statut du compte (actif/suspendu/banni)

**Endpoints requis :**
```
GET /api/users/:id
PUT /api/users/:id
PUT /api/users/:id/password
POST /api/users/:id/avatar
GET /api/users/:id/addresses
POST /api/users/:id/addresses
PUT /api/users/:id/addresses/:addressId
DELETE /api/users/:id/addresses/:addressId
```

### 1.3 Rôles et Permissions

**Rôles et leurs permissions :**

| Rôle | Permissions |
|------|-------------|
| **Admin** | Tout accès (CRUD complet sur toutes les ressources) |
| **Fournisseur** | Gérer ses produits, voir ses commandes, voir ses paiements |
| **Vendeur** | Importer produits, gérer sa boutique, voir ses commandes clients |
| **Client** | Commander, voir ses commandes, favoris, adresses |
| **Livreur** | Voir les missions disponibles, accepter/refuser livraisons |
| **Affilié** | Voir les sites, générer liens, voir ses commissions |

**Middleware RBAC requis :**
- Vérifier le rôle avant chaque action
- Retourner 403 si permission insuffisante

---

## 2. Gestion des Produits

### 2.1 CRUD Produits (Fournisseurs)

**Backend doit :**
- Créer des produits avec toutes les informations
- Modifier les produits (prix, stock, description)
- Supprimer des produits (soft delete recommandé)
- Gérer les stocks en temps réel
- Gérer les images (upload, delete)
- Catégoriser les produits

**Endpoints requis :**
```
GET /api/fournisseurs/:id/products
POST /api/fournisseurs/:id/products
GET /api/fournisseurs/:id/products/:productId
PUT /api/fournisseurs/:id/products/:productId
DELETE /api/fournisseurs/:id/products/:productId
POST /api/fournisseurs/:id/products/:productId/images
DELETE /api/fournisseurs/:id/products/:productId/images/:imageId
```

**Validation :**
- Prix positif
- Stock positif
- Nom et description obligatoires
- Au moins une image

### 2.2 Catalogue Produits (Tous utilisateurs)

**Backend doit :**
- Lister tous les produits avec pagination
- Filtrer par catégorie, prix, fournisseur
- Rechercher par nom/description
- Trier par prix, date, popularité
- Gérer les favoris (clients)

**Endpoints requis :**
```
GET /api/products?page=1&limit=20&category=electronics&minPrice=1000&maxPrice=50000&search=montre&sort=price_asc
GET /api/products/:id
POST /api/users/:userId/favorites/:productId
DELETE /api/users/:userId/favorites/:productId
GET /api/users/:userId/favorites
```

### 2.3 Importation Produits (Vendeurs)

**Backend doit :**
- Permettre aux vendeurs d'importer des produits du catalogue fournisseur
- Définir un prix de vente personnalisé
- Définir une marge bénéficiaire
- Masquer/afficher les produits importés
- Calculer automatiquement le stock virtuel

**Endpoints requis :**
```
GET /api/vendeurs/:id/catalogue-fournisseurs
POST /api/vendeurs/:id/imported-products
PUT /api/vendeurs/:id/imported-products/:importId
DELETE /api/vendeurs/:id/imported-products/:importId
GET /api/vendeurs/:id/imported-products
```

---

## 3. Gestion des Commandes

### 3.1 Création de Commande

**Backend doit :**
- Créer une commande avec panier complet
- Calculer le montant total
- Ajouter les frais de livraison
- Générer un numéro de commande unique
- Enregistrer l'adresse de livraison
- Créer les events de commande
- Déduire le stock (réservation)
- Envoyer notification au vendeur

**Endpoints requis :**
```
POST /api/orders
```

**Corps de la requête :**
```json
{
  "customerId": "USR-123",
  "items": [
    {
      "productId": "PRD-001",
      "quantity": 2,
      "sellerPrice": 28900
    }
  ],
  "deliveryAddress": {
    "fullName": "Jean Dupont",
    "phone": "+22990000000",
    "address": "123 Rue Principale",
    "city": "Cotonou",
    "instructions": "Sonnette à gauche"
  },
  "deliveryMethod": "standard"
}
```

### 3.2 Statuts de Commande

**Statuts et transitions automatiques :**
```
nouvelle → en_attente_confirmation → confirmee → en_attente_paiement_fournisseur 
→ transmise_fournisseur → en_preparation → expediee → en_livraison → livree
              ↓
            annulee
```

**Backend doit :**
- Mettre à jour le statut automatiquement selon les events
- Valider les transitions de statut
- Créer automatiquement les events
- Notifier les parties concernées

**Endpoints requis :**
```
GET /api/orders
GET /api/orders/:id
PUT /api/orders/:id/status
GET /api/orders/:id/events
GET /api/users/:userId/orders (filtrer par utilisateur)
```

### 3.3 Events de Commande

**Backend doit :**
- Créer un event à chaque changement de statut
- Enregistrer l'auteur et le rôle
- Ajouter des notes optionnelles
- Historique complet et immuable

**Endpoints requis :**
```
GET /api/orders/:orderId/events
POST /api/orders/:orderId/events
```

---

## 4. Système de Séquestre (Escrow)

### 4.1 Création de Compte de Séquestre

**Backend doit :**
- Créer automatiquement un compte de séquestre à chaque commande payée
- Bloquer le montant total payé par le client
- Calculer les montants dus à chaque partie :
  - Fournisseur : coût total des produits
  - Vendeur : (prix vente - coût) * quantité
  - Livreur : frais de livraison * 0.8 (80% au livreur, 20% à NEXORA)
  - NEXORA : 5% commission + 20% frais livraison
- Initialiser le statut à "fonds_bloques"

**Calcul de répartition :**
```
totalAmount = 50000 FCFA
supplierCost = 30000 FCFA
sellerPrice = 50000 FCFA
margin = 20000 FCFA
deliveryFee = 1500 FCFA

supplierAmount = 30000 FCFA
sellerAmount = 20000 FCFA
deliveryDriverAmount = 1500 * 0.8 = 1200 FCFA
nexoraCommission = 50000 * 0.05 = 2500 FCFA
nexoraDeliveryFee = 1500 * 0.2 = 300 FCFA
```

**Endpoints requis :**
```
POST /api/escrow (création automatique)
GET /api/escrow
GET /api/escrow/:orderId
PUT /api/escrow/:orderId/status
```

### 4.2 Transition de Statut

**Backend doit :**
- Passer de "fonds_bloques" à "eligible_distribution" quand livraison confirmée
- Passer à "en_cours_distribution" quand distribution lancée
- Passer à "partiellement_distribue" quand au moins un paiement effectué
- Passer à "totalement_distribue" quand tous les paiements effectués
- Passer à "en_litige" si litige ouvert
- Passer à "rembourse_en_cours" si remboursement initié

**Endpoints requis :**
```
PUT /api/escrow/:orderId/mark-eligible
PUT /api/escrow/:orderId/mark-dispute
PUT /api/escrow/:orderId/mark-refund
```

---

## 5. Distribution des Paiements

### 5.1 Distribution Automatique

**Backend doit :**
- Permettre à l'admin de lancer les distributions
- Calculer automatiquement les montants dus
- Créer des enregistrements de distribution
- Mettre à jour le statut du compte de séquestre
- Générer des références de paiement uniques

**Endpoints requis :**
```
GET /api/escrow/eligible-distribution
POST /api/escrow/:orderId/distribute
POST /api/escrow/:orderId/distribute/:beneficiaryType
```

**Corps de la requête :**
```json
{
  "beneficiaryType": "fournisseur",
  "amount": 30000,
  "method": "mobile_money",
  "accountDetails": "+22990000000",
  "initiatedBy": "admin@nexora.demo"
}
```

### 5.2 Méthodes de Paiement

**Backend doit :**
- Supporter : virement_bancaire, mobile_money, wave, moov_money, orange_money, flooz
- Valider les numéros de téléphone selon le fournisseur
- Valider les IBAN pour virements
- Simuler l'appel API aux fournisseurs de paiement
- Gérer les callbacks de confirmation de paiement

**Endpoints requis :**
```
GET /api/payout-methods
POST /api/distributions/:id/confirm
POST /api/distributions/:id/failed
```

### 5.3 Direct Payment

**Backend doit :**
- Permettre des paiements directs hors séquestre (cas exceptionnels)
- Valider le solde disponible
- Créer des audit logs
- Générer des références de paiement

**Endpoints requis :**
```
POST /api/distributions/direct
```

### 5.4 Validation de Sécurité

**Backend doit implémenter (`src/lib/financialSecurity.ts`) :**
- Vérifier que le compte de séquestre existe
- Vérifier que le statut est "eligible_distribution"
- Vérifier que le montant demandé ≤ montant disponible
- Empêcher les paiements en double
- Créer un audit log pour chaque transaction
- Valider le compte bénéficiaire

**Audit log structure :**
```json
{
  "id": "AUDIT-123",
  "action": "INITIATE_TRANSFER",
  "orderId": "NX-2026001",
  "amount": 30000,
  "beneficiaryType": "fournisseur",
  "initiatedBy": "admin@nexora.demo",
  "details": "Méthode: mobile_money, Compte: +22990...",
  "timestamp": "2026-12-21T10:30:00Z"
}
```

---

## 6. Système de Messagerie

### 6.1 Gestion des Conversations

**Backend doit :**
- Créer automatiquement des conversations entre rôles
- Créer des conversations liées à une commande
- Liste des conversations par utilisateur
- Filtrer par rôle, commande, date
- Gérer les compteurs de messages non lus

**Endpoints requis :**
```
GET /api/conversations
GET /api/conversations/:id
POST /api/conversations
DELETE /api/conversations/:id
GET /api/conversations/unread-count
PUT /api/conversations/:id/mark-read
```

### 6.2 Gestion des Messages

**Backend doit :**
- Envoyer des messages texte
- Envoyer des messages structurés (order_request, order_confirmation, etc.)
- Gérer les statuts de message (sent → delivered → read)
- Attacher des messages à des commandes
- Gérer les partages de localisation GPS
- Historique complet des messages

**Endpoints requis :**
```
GET /api/conversations/:conversationId/messages
POST /api/messages
PUT /api/messages/:id/read
GET /api/messages/:id
```

**Types de messages :**
```typescript
"text" | "order_request" | "order_confirmation" | "delivery_request" 
| "location_request" | "delivery_confirmation" | "system"
```

**Message avec localisation :**
```json
{
  "conversationId": "CONV-123",
  "senderId": "USR-456",
  "receiverId": "USR-789",
  "content": "Je suis à votre adresse",
  "type": "location_request",
  "location": {
    "lat": 6.4934,
    "lng": 2.6173,
    "address": "Quartier Cadjèhoun, Cotonou"
  }
}
```

### 6.3 Notifications en Temps Réel

**Backend doit (via WebSockets) :**
- Émettre un event quand nouveau message reçu
- Émettre un event quand conversation marquée lue
- Émettre un event quand nouveau message dans conversation
- Gérer les connexions utilisateurs en temps réel
- Envoyer des notifications push (optionnel)

**WebSocket events :**
```javascript
socket.on('message:new', (data) => { /* nouveau message */ })
socket.on('message:read', (data) => { /* message lu */ })
socket.on('conversation:new', (data) => /* nouvelle conversation */ })
socket.on('unread:update', (data) => /* compteur mis à jour */ })
```

### 6.4 Actions Rapides

**Backend doit supporter les actions prédéfinies :**
- `order_request`: Client demande commande
- `order_confirmation`: Vendeur confirme commande
- `supplier_notification`: Vendeur notifie fournisseur
- `delivery_request`: Vendeur demande livraison
- `location_request`: Livreur demande localisation
- `delivery_arrived`: Livreur notifie arrivée
- `delivery_complete`: Livreur confirme livraison terminée

---

## 7. Gestion des Livraisons

### 7.1 Missions de Livraison

**Backend doit :**
- Créer des missions de livraison quand commande expédiée
- Assigner des livreurs aux missions
- Permettre aux livreurs d'accepter/refuser
- Gérer les statuts de mission
- Calculer les frais de livraison
- Gérer la localisation GPS en temps réel

**Endpoints requis :**
```
GET /api/livreurs/:id/missions
GET /api/livreurs/:id/missions/available
POST /api/livreurs/:id/missions/:missionId/accept
POST /api/livreurs/:id/missions/:missionId/reject
PUT /api/livreurs/:id/missions/:missionId/status
GET /api/livreurs/:id/missions/:missionId
POST /api/livreurs/:id/missions/:missionId/location
```

**Statuts de mission :**
```
disponible → acceptée → en_cours → termine → annulee
```

### 7.2 Itinéraires et Localisation

**Backend doit :**
- Calculer les itinéraires optimisés
- Gérer les checkpoints de livraison
- Enregistrer la position GPS du livreur
- Mettre à jour l'ETA en temps réel
- Gérer les preuves de livraison (signature, photo)

**Endpoints requis :**
```
POST /api/livreurs/:id/missions/:missionId/location
POST /api/livreurs/:id/missions/:missionId/complete
POST /api/livreurs/:id/missions/:missionId/proof
```

---

## 8. Gestion des Litiges

### 8.1 Création de Litige

**Backend doit :**
- Permettre aux clients d'ouvrir un litige
- Permettre aux admins de créer des litiges
- Catégoriser les raisons (produit non conforme, non livré, etc.)
- Associer un litige à une commande
- Bloquer automatiquement le compte de séquestre associé

**Endpoints requis :**
```
POST /api/disputes
GET /api/disputes
GET /api/disputes/:id
GET /api/orders/:orderId/disputes
```

### 8.2 Résolution de Litige

**Backend doit :**
- Permettre aux admins de résoudre les litiges
- Valider les remboursements
- Mettre à jour le statut du compte de séquestre
- Envoyer notifications aux parties
- Historique des décisions

**Endpoints requis :**
```
PUT /api/disputes/:id/resolve
POST /api/disputes/:id/refund
GET /api/disputes/:id/evidence
POST /api/disputes/:id/evidence
```

**Statuts de litige :**
```
ouvert → en_investigation → resolu → rejete → ferme
```

---

## 9. Système d'Affiliation

### 9.1 Sites d'Affiliation

**Backend doit :**
- Permettre aux admins de créer des sites d'affiliation
- Définir les catégories de produits par site
- Définir les commissions (pourcentage ou fixe)
- Gérer l'accès payant ou gratuit aux sites
- Gérer le statut des sites (brouillon, publié, désactivé)

**Endpoints requis :**
```
GET /api/affiliate-sites
POST /api/affiliate-sites
GET /api/affiliate-sites/:id
PUT /api/affiliate-sites/:id
DELETE /api/affiliate-sites/:id
GET /api/affiliate-sites/:id/products
POST /api/affiliate-sites/:id/products
PUT /api/affiliate-sites/:id/products/:productId
DELETE /api/affiliate-sites/:id/products/:productId
```

### 9.2 Accès aux Sites

**Backend doit :**
- Permettre aux affiliés d'acheter l'accès aux sites
- Créer des enregistrements d'accès
- Gérer les dates d'expiration
- Valider les paiements d'accès
- Envoyer les paiements d'accès aux admins

**Endpoints requis :**
```
GET /api/affiliates/:id/accessible-sites
POST /api/affiliates/:id/sites/:siteId/purchase
GET /api/affiliates/:id/sites
GET /api/affiliates/:id/sites/:siteId/payments
```

### 9.3 Liens d'Affiliation

**Backend doit :**
- Générer des liens de tracking uniques
- Enregistrer les clics sur les liens
- Enregistrer les conversions (ventes)
- Calculer automatiquement les commissions
- Gérer le statut des liens (actif/désactivé)

**Endpoints requis :**
```
GET /api/affiliates/:id/links
POST /api/affiliates/:id/links
PUT /api/affiliates/:id/links/:linkId
DELETE /api/affiliates/:id/links/:linkId
POST /api/links/:linkId/click
POST /api/links/:linkId/conversion
```

### 9.4 Commissions

**Backend doit :**
- Calculer les commissions automatiquement
- Enregistrer les commissions dues
- Marquer les commissions comme disponibles
- Permettre aux affiliés de demander le retrait
- Gérer les paiements de commissions

**Endpoints requis :**
```
GET /api/affiliates/:id/commissions
GET /api/affiliates/:id/commissions/disponible
POST /api/affiliates/:id/commissions/:id/withdraw
GET /api/commissions/admin
POST /api/commissions/:id/payout
```

**Calcul de commission :**
```
percentage: commissionValue = prix * (commissionValue / 100)
fixed: commissionValue = montant fixe
```

---

## 10. Statistiques et Reporting

### 10.1 Statistiques par Rôle

**Backend doit fournir :**

**Admin :**
- Total utilisateurs par rôle
- Total commandes et chiffre d'affaires
- Total transactions
- Commissions en attente
- Litiges ouverts
- Solde séquestre total

**Fournisseur :**
- Produits publiés
- Commandes reçues
- En préparation
- Revenus en attente
- Stock total

**Vendeur :**
- Chiffre d'affaires
- Commandes reçues
- Produits actifs
- Bénéfice estimé
- Solde disponible

**Client :**
- Commandes totales
- En cours
- Favoris
- Dépenses cumulées

**Livreur :**
- Missions disponibles
- Livraisons en cours
- Livrées ce mois
- Revenus

**Affilié :**
- Sites accessibles
- Produits promus
- Clics
- Commissions disponibles

**Endpoints requis :**
```
GET /api/admin/statistics
GET /api/fournisseurs/:id/statistics
GET /api/vendeurs/:id/statistics
GET /api/clients/:id/statistics
GET /api/livreurs/:id/statistics
GET /api/affilies/:id/statistics
```

### 10.2 Rapports

**Backend doit :**
- Générer des rapports de ventes (période configurable)
- Générer des rapports de paiements
- Exporter en CSV/Excel/PDF
- Graphiques et tableaux de bord

**Endpoints requis :**
```
GET /api/reports/sales?from=2026-01-01&to=2026-12-31
GET /api/reports/payouts?from=2026-01-01&to=2026-12-31
GET /api/reports/commissions?from=2026-01-01&to=2026-12-31
GET /api/reports/:id/export?format=csv
```

---

## 11. Gestion des Notifications

### 11.1 Types de Notifications

**Backend doit envoyer des notifications pour :**
- Nouvelle commande (vendeur)
- Commande confirmée (client)
- Commande expédiée (client)
- Mission de livraison (livreur)
- Message reçu (tous)
- Commission disponible (affilié)
- Paiement reçu (tous)
- Litige ouvert (admin)

### 11.2 Canaux de Notification

**Backend doit supporter :**
- Notifications in-app (marqueur unread)
- Email (SMTP config)
- SMS (optionnel)
- Push notifications (optionnel)

**Endpoints requis :**
```
GET /api/users/:id/notifications
PUT /api/users/:id/notifications/:notificationId/read
PUT /api/users/:id/notifications/read-all
DELETE /api/users/:id/notifications/:notificationId
POST /api/users/:id/notifications/settings
PUT /api/users/:id/notifications/settings
```

---

## 12. Validation et Sécurité

### 12.1 Validation des Inputs

**Backend doit valider :**
- Tous les emails (format, unicité)
- Tous les montants (positifs, format monétaire)
- Tous les numéros de téléphone (format selon pays)
- Tous les IDs (existence, appartenance)
- Les transitions de statut (validité)

### 12.2 Rate Limiting

**Backend doit implémenter :**
- Rate limiting par IP
- Rate limiting par utilisateur
- Rate limiting par endpoint sensible
- Protection contre DDoS

### 12.3 Sécurité

**Backend doit :**
- Utiliser HTTPS en production
- Valider les tokens JWT à chaque requête
- Sanitiser tous les inputs
- Hasher les mots de passe
- Gérer les CORS correctement
- Logger les actions sensibles
- Implementer RBAC strict

---

## 13. Base de Données

### 13.1 Tables Requises

**Users**
```sql
- id (UUID, PK)
- email (unique, index)
- password_hash
- role (enum)
- name
- phone
- status (enum: active/suspended/banned)
- created_at
- updated_at
```

**Products**
```sql
- id (UUID, PK)
- supplier_id (FK users)
- name
- category
- price (decimal)
- cost (decimal)
- stock (integer)
- description (text)
- images (JSON array)
- specs (JSON)
- status (enum)
- created_at
- updated_at
```

**Orders**
```sql
- id (UUID, PK)
- customer_id (FK users)
- seller_id (FK users)
- total_amount (decimal)
- total_cost (decimal)
- margin (decimal)
- delivery_fee (decimal)
- status (enum)
- payment_status (enum)
- delivery_address (JSON)
- created_at
- updated_at
```

**Order_Items**
```sql
- id (UUID, PK)
- order_id (FK orders)
- product_id (FK products)
- quantity (integer)
- seller_price (decimal)
- supplier_cost (decimal)
```

**Escrow_Accounts**
```sql
- id (UUID, PK)
- order_id (FK orders, unique)
- customer_id (FK users)
- seller_id (FK users)
- supplier_id (FK users)
- delivery_driver_id (FK users, nullable)
- total_amount (decimal)
- supplier_amount (decimal)
- seller_amount (decimal)
- delivery_driver_amount (decimal)
- nexora_commission (decimal)
- status (enum)
- blocked_date
- eligible_date (nullable)
- release_date (nullable)
```

**Distributions**
```sql
- id (UUID, PK)
- order_id (FK orders)
- beneficiary_id (FK users)
- beneficiary_type (enum)
- amount (decimal)
- method (enum)
- account_details
- status (enum)
- reference (unique)
- initiated_by (FK users)
- initiated_at
- completed_at (nullable)
```

**Messages**
```sql
- id (UUID, PK)
- conversation_id (FK conversations)
- sender_id (FK users)
- receiver_id (FK users)
- content (text)
- type (enum)
- status (enum)
- order_id (FK orders, nullable)
- location (JSON, nullable)
- created_at
- read_at (nullable)
```

**Conversations**
```sql
- id (UUID, PK)
- participants (JSON array)
- order_id (FK orders, nullable)
- unread_count (integer)
- created_at
- updated_at
```

**Disputes**
```sql
- id (UUID, PK)
- order_id (FK orders)
- customer_id (FK users)
- reason
- description
- status (enum)
- refund_amount (decimal, nullable)
- resolved_at (nullable)
- admin_id (FK users, nullable)
```

**Affiliate_Sites**
```sql
- id (UUID, PK)
- name
- slug (unique)
- category
- access_type (enum)
- access_fee (decimal)
- status (enum)
- max_products (integer)
- created_by (FK users)
```

**Affiliate_Links**
```sql
- id (UUID, PK)
- affiliate_id (FK users)
- site_id (FK affiliate_sites)
- product_id
- link (unique)
- status (enum)
- clicks (integer)
- conversions (integer)
- commission_earned (decimal)
```

**Affiliate_Commissions**
```sql
- id (UUID, PK)
- affiliate_id (FK users)
- site_id (FK affiliate_sites)
- product_id
- amount (decimal)
- status (enum)
- period
```

### 13.2 Indexes Requis

```sql
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_seller ON orders(seller_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at);
CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);
CREATE INDEX idx_escrow_order ON escrow_accounts(order_id);
CREATE INDEX idx_escrow_status ON escrow_accounts(status);
CREATE INDEX idx_distributions_beneficiary ON distributions(beneficiary_id);
CREATE INDEX idx_distributions_status ON distributions(status);
```

---

## 14. API REST Complète

### 14.1 Authentification
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
GET    /api/auth/me
```

### 14.2 Utilisateurs
```
GET    /api/users
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id
PUT    /api/users/:id/status
GET    /api/users/:id/addresses
POST   /api/users/:id/addresses
PUT    /api/users/:id/addresses/:addressId
DELETE /api/users/:id/addresses/:addressId
```

### 14.3 Produits
```
GET    /api/products
GET    /api/products/:id
POST   /api/fournisseurs/:id/products
PUT    /api/fournisseurs/:id/products/:productId
DELETE /api/fournisseurs/:id/products/:productId
GET    /api/vendeurs/:id/catalogue-fournisseurs
POST   /api/vendeurs/:id/imported-products
GET    /api/vendeurs/:id/imported-products
PUT    /api/vendeurs/:id/imported-products/:importId
DELETE /api/vendeurs/:id/imported-products/:importId
```

### 14.4 Commandes
```
GET    /api/orders
GET    /api/orders/:id
POST   /api/orders
PUT    /api/orders/:id/status
GET    /api/orders/:id/events
GET    /api/users/:userId/orders
```

### 14.5 Séquestre
```
GET    /api/escrow
GET    /api/escrow/:orderId
GET    /api/escrow/eligible-distribution
POST   /api/escrow/:orderId/distribute
POST   /api/escrow/:orderId/distribute/:beneficiaryType
PUT    /api/escrow/:orderId/mark-eligible
PUT    /api/escrow/:orderId/mark-dispute
PUT    /api/escrow/:orderId/mark-refund
```

### 14.6 Distributions
```
GET    /api/distributions
GET    /api/distributions/:id
POST   /api/distributions/direct
PUT    /api/distributions/:id/confirm
PUT    /api/distributions/:id/failed
GET    /api/users/:userId/distributions
```

### 14.7 Messagerie
```
GET    /api/conversations
GET    /api/conversations/:id
POST   /api/conversations
DELETE /api/conversations/:id
GET    /api/conversations/:id/messages
POST   /api/messages
PUT    /api/messages/:id/read
GET    /api/conversations/unread-count
PUT    /api/conversations/:id/mark-read
```

### 14.8 Livraisons
```
GET    /api/livreurs/:id/missions
GET    /api/livreurs/:id/missions/available
POST   /api/livreurs/:id/missions/:missionId/accept
POST   /api/livreurs/:id/missions/:missionId/reject
PUT    /api/livreurs/:id/missions/:missionId/status
POST   /api/livreurs/:id/missions/:missionId/location
POST   /api/livreurs/:id/missions/:missionId/complete
```

### 14.9 Litiges
```
GET    /api/disputes
GET    /api/disputes/:id
POST   /api/disputes
PUT    /api/disputes/:id/resolve
POST   /api/disputes/:id/refund
GET    /api/orders/:orderId/disputes
```

### 14.10 Affiliation
```
GET    /api/affiliate-sites
POST   /api/affiliate-sites
GET    /api/affiliate-sites/:id
PUT    /api/affiliate-sites/:id
DELETE /api/affiliate-sites/:id
GET    /api/affiliates/:id/sites
POST   /api/affiliates/:id/sites/:siteId/purchase
GET    /api/affiliates/:id/links
POST   /api/affiliates/:id/links
GET    /api/affiliates/:id/commissions
POST   /api/affiliates/:id/commissions/:id/withdraw
```

### 14.11 Statistiques
```
GET    /api/admin/statistics
GET    /api/fournisseurs/:id/statistics
GET    /api/vendeurs/:id/statistics
GET    /api/clients/:id/statistics
GET    /api/livreurs/:id/statistics
GET    /api/affilies/:id/statistics
```

### 14.12 Notifications
```
GET    /api/users/:id/notifications
PUT    /api/users/:id/notifications/:notificationId/read
PUT    /api/users/:id/notifications/read-all
DELETE /api/users/:id/notifications/:notificationId
```

---

## 15. WebSocket Events

### 15.1 Events à émettre

```javascript
// Nouveau message
socket.emit('message:new', { messageId, conversationId, senderId, content })

// Message lu
socket.emit('message:read', { messageId, conversationId })

// Nouvelle conversation
socket.emit('conversation:new', { conversationId, participants })

// Mise à jour compteur non lu
socket.emit('unread:update', { conversationId, count })

// Notification
socket.emit('notification:new', { notificationId, type, title, message })

// Mise à jour commande
socket.emit('order:updated', { orderId, status })

// Nouvelle mission
socket.emit('mission:new', { missionId, orderId, pickup, drop })
```

---

## 16. Tâches Automatisées (Cron Jobs)

### 16.1 Tâches à implémenter

**Backend doit exécuter :**
- Nettoyer les tokens expirés (quotidien)
- Archiver les anciennes données (mensuel)
- Calculer les commissions pendantes (quotidien)
- Envoyer les rappels de livraison (quotidien)
- Nettoyer les sessions expirées (quotidien)
- Générer les rapports quotidiens (quotidien)

---

## 17. Configuration Requise

### 17.1 Variables d'environnement

```env
# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/nexora
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d

# SMTP
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=noreply@nexora.com
SMTP_PASS=your-password

# SMS (optionnel)
SMS_API_KEY=your-sms-api-key

# Payment Gateways
WAVE_API_KEY=your-wave-key
MOOV_MONEY_API_KEY=your-moov-key
ORANGE_MONEY_API_KEY=your-orange-key

# Storage
AWS_S3_BUCKET=nexora-uploads
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key

# WebSocket
WS_PORT=3001
```

---

## 18. Tests Requis

### 18.1 Tests Unitaires

Backend doit avoir des tests pour :
- Authentification (login, register, refresh token)
- Validation des inputs
- Calculs financiers (séquestre, distributions)
- Gestion des statuts de commande
- Calculs de commissions

### 18.2 Tests d'Intégration

Backend doit avoir des tests pour :
- Flux complet de commande
- Flux de distribution des fonds
- Flux de messagerie
- Gestion des litiges
- Création de liens d'affiliation

### 18.3 Tests E2E

Backend doit avoir des tests pour :
- Inscription → Commande → Paiement → Livraison
- Affiliation → Clic → Conversion → Commission
- Litige → Résolution → Remboursement

---

## 19. Déploiement

### 19.1 Recommandations

- **Base de données** : PostgreSQL sur RDS ou DigitalOcean
- **Cache** : Redis pour sessions et WebSocket
- **Stockage** : AWS S3 pour les images
- **Serveur** : Node.js sur VPS ou ECS/DigitalOcean App Platform
- **CDN** : CloudFlare pour les assets statiques
- **Monitoring** : Datadog ou New Relic
- **Logs** : CloudWatch ou Papertrail

### 19.2 Configuration de Production

- HTTPS obligatoire (Let's Encrypt)
- Compression gzip activée
- CORS configuré pour le domaine frontend
- Rate limiting actif
- Backups quotidiens de la base de données
- Health check endpoint (/health)

---

## 20. Comptes de Démonstration

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Admin | admin@nexora.demo | (n'importe) |
| Fournisseur | fournisseur@nexora.demo | (n'importe) |
| Vendeur | vendeur@nexora.demo | (n'importe) |
| Client | client@nexora.demo | (n'importe) |
| Livreur | livreur@nexora.demo | (n'importe) |
| Affilié | affilie@nexora.demo | (n'importe) |

---

## 21. Notes Techniques

### 21.1 Architecture Actuelle

Le système actuel utilise `localStorage` pour la démonstration. En production, cette approche **ne doit pas être utilisée** car :
- Les données sont perdues si le cache est vidé
- Pas de persistance entre appareils
- Pas de sécurité côté serveur
- Pas de scalabilité
- Pas de temps réel multi-utilisateur

### 21.2 Migration Priorités

Pour migrer vers un vrai backend, prioriser dans cet ordre :
1. Base de données et authentification
2. CRUD produits et commandes
3. Système de séquestre
4. Distribution des paiements
5. Messagerie + WebSockets
6. Affiliation
7. Statistiques et rapports

### 21.3 Fichiers Source à Référencer

- `src/lib/data.ts` : Types et structures de données
- `src/lib/storage.ts` : Gestion de l'état local
- `src/lib/financialSecurity.ts` : Sécurité financière
- `src/components/Messaging.tsx` : Composant de messagerie
- `src/components/EscrowDashboard.tsx` : Dashboard séquestre
- `src/components/DistributionDetailModal.tsx` : Détails distribution
- `src/components/DirectPayment.tsx` : Paiement direct
- `src/components/Workspace.tsx` : Composant principal

---

## Conclusion

Ce document spécifie toutes les fonctionnalités que le backend NEXORA doit implémenter. Le backend doit être développé en suivant ces spécifications pour assurer une expérience utilisateur cohérente et sécurisée.
