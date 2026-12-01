# NEXORA — plateforme e-commerce multiservices

Frontend de démonstration développé avec Next.js App Router, React, TypeScript et Tailwind CSS. Projet préparé par 3ADev Innovation.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000.

## Comptes de démonstration

Mot de passe commun : `Nexora123!`

- Administrateur : admin@nexora.demo
- Fournisseur : fournisseur@nexora.demo
- Vendeur : vendeur@nexora.demo
- Client : client@nexora.demo
- Livreur : livreur@nexora.demo
- Affilié : affilie@nexora.demo

## Fonctionnement

- Authentification, rôles et sessions simulés côté navigateur.
- Données conservées dans LocalStorage.
- Les paiements, commandes, commissions et missions sont des simulations : aucun paiement ou transfert réel n'est effectué.
- Le compte administrateur est fourni en démonstration. L'inscription publique propose les cinq rôles opérationnels.
- Les espaces des six rôles ont des routes et navigations distinctes.

## Structure

- `src/app` : routes publiques, authentification et espaces par rôle.
- `src/components` : composants d'interface et modules fonctionnels.
- `src/lib/data.ts` : jeu de données de démonstration.
- `src/lib/storage.ts` : stockage et session locale.

## Important — avant production

Cette version ne fournit ni authentification sécurisée, ni base de données, ni paiement réel. Les données sont stockées dans le navigateur et peuvent être effacées par l'utilisateur. Avant une mise en production, connecter une API backend (par exemple Django REST), une base de données, une authentification serveur, des autorisations côté serveur, un prestataire de paiement et des services de livraison.
