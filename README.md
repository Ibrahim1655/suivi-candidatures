# Candidatures — suivi de recherche de stage et d'alternance

Application **Next.js (App Router)** en **JavaScript** et **Tailwind CSS** pour suivre ses candidatures
dans un tableau en colonnes : À postuler → Postulé → Entretien → Offre / Refusé.

![Tableau des candidatures](docs/tableau.png)

## Fonctionnalités

- Tableau des candidatures par statut, avec boutons ← / → pour faire avancer une candidature
- Recherche (entreprise ou poste) et filtre stage / alternance, combinables
- Ajout, modification et suppression d'une candidature (formulaire avec messages d'erreur)
- Fiche détaillée avec fil d'Ariane et titre d'onglet dynamique
- Page d'accueil avec indicateurs (taux d'entretien, offres…) et répartition par statut
- États de chargement, d'erreur et page « Candidature introuvable »

## Architecture

```
Navigateur → Page serveur (/candidatures) → fetch("/api/candidatures") → Route Handler → data/candidatures.json
```

- Le fichier JSON joue le rôle de base de données, les **Route Handlers** celui d'une API REST.
- Les pages sont des **composants serveur** qui appellent l'API (`src/lib/api.js`).
- Les parties interactives (tableau filtrable, formulaire, boutons) sont des **composants client**
  qui appellent l'API avec `fetch` puis rafraîchissent la page (`router.refresh()`).
- L'API simulée pourra être remplacée par une API **Spring Boot** sans changer le contrat JSON.

### API

| Méthode | Route                        | Rôle                                         |
| ------- | ---------------------------- | -------------------------------------------- |
| GET     | `/api/candidatures`          | Liste (filtres `?statut=` et `?type=`)        |
| POST    | `/api/candidatures`          | Création (400 si données invalides)           |
| GET     | `/api/candidatures/[id]`     | Détail (404 si introuvable)                   |
| PATCH   | `/api/candidatures/[id]`     | Modification partielle (ex. changer le statut)|
| DELETE  | `/api/candidatures/[id]`     | Suppression                                  |

## Lancer le projet

```bash
npm install
npm run dev          # http://localhost:3000
npm run reset-demo   # remet les données de démonstration
```

Si le serveur tourne sur un autre port, définir `NEXT_PUBLIC_BASE_URL` (ex. `http://localhost:3001`).

## Structure

```
src/
├── app/
│   ├── layout.js, page.js            (accueil + indicateurs)
│   ├── api/candidatures/route.js     (GET, POST)
│   ├── api/candidatures/[id]/route.js (GET, PATCH, DELETE)
│   └── candidatures/
│       ├── page.js, loading.js, error.js
│       ├── nouvelle/page.js
│       └── [id]/ page.js, not-found.js, modifier/page.js
├── components/  (Navbar, NavLink, Tableau, CandidatureCard, FormulaireCandidature, ActionsCandidature)
├── data/candidatures.json
└── lib/  (api.js, store.js, constantes.js)
```
