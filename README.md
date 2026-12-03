# UM6P Events

Application web de consultation et de vote pour les événements universitaires, développée avec Vue.js 3 et Firebase.

Ce projet a été réalisé dans le cadre du TP 6 de Développement Backend en JavaScript à l'École Nationale des Sciences Appliquées de Safi (ENSA Safi).

## Démonstration

**Application en ligne :** [UM6P Events](https://um6p-events-e2a18.web.app)

## Fonctionnalités

- Inscription et connexion des étudiants.
- Vérification de l'adresse e-mail universitaire.
- Authentification avec Google.
- Consultation des événements universitaires.
- Affichage des images, descriptions, dates et tarifs.
- Système de vote Yes / No.
- Limitation à un seul vote par étudiant et par événement.
- Actualisation des résultats en temps réel.
- Protection des données avec les règles de sécurité Firestore.
- Interface responsive.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| Vue.js 3 | Interface utilisateur |
| JavaScript | Logique applicative |
| Vite | Développement et build |
| Vue Router | Navigation et protection des routes |
| Firebase Authentication | Authentification |
| Cloud Firestore | Base de données NoSQL |
| Firebase Hosting | Déploiement |
| Firebase Admin SDK | Ajout automatisé des événements |
| Lucide Icons | Icônes |
| CSS3 | Design responsive |

## Architecture du projet

```
um6p-events/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.vue
│   │   └── EventCard.vue
│   ├── router/
│   │   └── index.js
│   ├── views/
│   │   ├── Login.vue
│   │   ├── Register.vue
│   │   └── Events.vue
│   ├── App.vue
│   ├── firebase.js
│   ├── main.js
│   └── style.css
├── .firebaserc
├── .gitignore
├── firebase.json
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Base de données

La base de données Cloud Firestore est organisée en deux collections.

### Events

| Champ | Type |
|---|---|
| title | String |
| description | String |
| img | String |
| date | Timestamp |
| isFree | Boolean |
| Price | Number |
| yesVotes | Integer |
| noVotes | Integer |
| createdAt | Timestamp |
| updatedAt | Timestamp |

### Votes

| Champ | Type |
|---|---|
| eventId | String |
| userId | String |
| vote | String (yes / no) |
| createdAt | Timestamp |

Chaque document de vote possède un identifiant unique `eventId_userId`, permettant, avec les règles de sécurité, d'empêcher les votes multiples.

## Fonctionnement du système de vote

Le système repose sur les transactions Firestore (`runTransaction`) pour garantir la cohérence des données.

1. Vérification de l'authentification de l'étudiant.
2. Vérification de l'existence d'un vote précédent.
3. Enregistrement du vote dans la collection Votes.
4. Incrémentation du compteur correspondant.
5. Actualisation des résultats en temps réel avec `onSnapshot()`.

Un vote enregistré ne peut être ni modifié ni annulé par l'étudiant.

## Sécurité

- Vérification des adresses e-mail.
- Protection des routes avec Vue Router.
- Contrôle des accès avec Firestore Security Rules.
- Prévention des votes multiples.
- Protection contre la manipulation des compteurs.
- Enregistrement atomique des votes.

Pour faciliter les tests dans le cadre du TP, le domaine universitaire autorisé est actuellement `@uca.ac.ma`. Le nom et le contexte initial du projet UM6P Events sont conservés.

## Installation locale

### Prérequis

- Node.js
- npm
- Un projet Firebase configuré

### Installation des dépendances

```bash
npm install
```

Configurer Firebase dans `src/firebase.js`, activer Firebase Authentication et Cloud Firestore, puis appliquer les règles de sécurité.

### Lancement de l'application

```bash
npm run dev
```

L'application est accessible sur :

http://localhost:5173

## Déploiement

```bash
npm run build
firebase deploy --only hosting
```

## Contexte académique

- Université : Université Cadi Ayyad
- Établissement : ENSA Safi
- Département : IRT
- Module : Développement Backend en JavaScript
- TP : 6 — Application de vote événementiel

## Auteur

Abderrahmane Loukrati

---

Projet réalisé à des fins pédagogiques.