# Ned Taxi Genève - Architecture & Documentation Technique

> **Version 3.0** - Refonte complète : Performance, SEO & Expérience Utilisateur.

Ce dépôt héberge le code source du site vitrine [Ned Taxi Genève](https://ned-taxi-geneve.ch), une application React moderne conçue pour allier excellence technique et performance commerciale. L'architecture repose sur une génération statique (SSG) hybride, garantissant un référencement optimal et des temps de chargement instantanés.

---

## 🏗️ Architecture & Choix Techniques

Le projet a été pensé pour répondre à trois impératifs : **Performance**, **Maintenabilité** et **Évolutivité**.

### Core Stack
- **React 18+ & TypeScript 5** : Typage strict pour une robustesse maximale et une maintenance facilitée.
- **Vite 6** : Build tool de nouvelle génération pour un HMR instantané et des builds de production optimisés.
- **Vite-React-SSG** : Génération statique (Static Site Generation) pour un SEO parfait et un First Contentful Paint (FCP) minimal.
- **Tailwind CSS 4** : Approche "Utility-First" pour un design système cohérent et un CSS bundle ultra-léger (purge automatique).

### Internationalisation (i18n)
L'application est nativement multilingue (FR, EN, DE) :
- **Routing** : Gestion des langues via URL (`/en`, `/de`) pour un référencement distinct par marché.
- **Detection** : Hook personnalisé `useCurrentLang` et détection intelligente des préférences utilisateur.
- **Contenu** : Architecture hybride mêlant dictionnaires JSON (UI) et fichiers Markdown/MDX (Contenu riche/Blogs).

---

## 🚀 Fonctionnalités Clés & Innovations

### 1. Système de Tarification Dynamique (`PriceSimulator`)
Un moteur de calcul de prix côté client, complexe et précis :
- **Algorithme** : Prise en compte des zones géographiques (Genève vs Extérieur/Céligny), des horaires (Tarif I/II) et des suppléments.
- **Géocodage** : Intégration de l'API Nominatim pour l'autocomplétion et le géocodage inversé.
- **Routage** : Calcul de distance réel via OSRM (Open Source Routing Machine).

### 2. Optimisation SEO & GEO (Generative Engine Optimization)
Le site est conçu pour dominer les SERPs et les réponses d'IA :
- **Données Structurées** : Schémas JSON-LD avancés (`TaxiService`, `Product`, `FAQPage`, `BreadcrumbList`) injectés dynamiquement.
- **Meta Tags** : Gestion fine des balises OpenGraph et Twitter Cards via le composant `SEO`.
- **Performance** : Score Lighthouse cible de **95-100** (Performance, Accessibility, Best Practices, SEO).

### 3. Expérience Utilisateur (UX)
- **Dark Mode** : Support natif et persistant (localStorage + media query system).
- **PWA (Progressive Web App)** : Capacité "Install-on-home-screen" et stratégies de cache via Service Workers.
- **Accessibilité** : Respect des normes WCAG (audit a11y intégré).

---

## 🛠️ Installation & Développement

Environnement requis : **Node.js v20+**

```bash
# 1. Cloner le projet
git clone [repo-url]
cd ned-taxi-geneve-react

# 2. Installer les dépendances
npm ci

# 3. Lancer le serveur de développement
npm run dev
```

### Scripts Disponibles

| Commande | Description |
| :--- | :--- |
| `npm run dev` | Lance le serveur de développement (HMR actif). |
| `npm run build` | Compile l'application pour la production (SSG + Assets). |
| `npm run preview` | Prévisualise le build de production localement. |
| `npm run lint` | Analyse statique du code (ESLint). |
| `npm run typecheck` | Vérification stricte des types TypeScript. |
| `npm run test:all` | Suite complète : Lint, Typecheck et Tests E2E. |

---

## 📂 Structure du Projet

Une organisation modulaire favorisant la séparation des responsabilités :

```
src/
├── assets/          # Ressources statiques optimisées (WebP)
├── components/      # Bibliothèque de composants UI (Architecture Atomique)
│   ├── ui/          # Composants atomiques (Button, Card, Modal)
│   ├── forms/       # Logique métier des formulaires (React Hook Form)
│   └── pricing/     # Moteur de tarification isolé
├── content/         # Contenu éditorial (Markdown/MDX) par langue
├── data/            # Sources de vérité (Configuration, Tarifs, FAQ)
├── hooks/           # Logique réutilisable (Custom Hooks)
├── locales/         # Dictionnaires de traduction i18n
├── routes/          # Pages et vues de l'application
└── utils/           # Fonctions utilitaires pures (Helpers)
```

---

## ✅ Assurance Qualité (QA)

La qualité du code est garantie par un pipeline strict :
- **Linting** : Règles ESLint personnalisées pour React/TS.
- **Tests** : Tests E2E pour valider les parcours critiques (Réservation, Simulation de prix).
- **Review** : Chaque fonctionnalité respecte les principes SOLID et DRY.

---

## 👤 Auteur & Contact

**Marco Vlajkovic** - Lead Developer
*Développé pour Ned Taxi Genève*