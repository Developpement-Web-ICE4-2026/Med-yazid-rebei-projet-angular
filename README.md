# 🌱 EcoTrack – Gestion d'Empreinte Carbone et Suivi de Flotte

> **Projet individuel – Module Développement Angular**  
> **Étudiant :** REBEI Mohamed Yazid  
> **Organisation GitHub :** [Angluar-ICE4](https://github.com/Angluar-ICE4)  
> **Dépôt :** `rebei-yazid-ecotrack`

---

## 📌 1. Présentation du projet

**EcoTrack** est une application web d'entreprise dédiée à la Responsabilité Sociétale des Entreprises (RSE) et à la mobilité durable. Elle permet aux gestionnaires de flotte et aux conducteurs de :
- Gérer l'inventaire des véhicules de l'entreprise (électriques, hybrides, essence, diesel).
- Enregistrer et suivre les trajets effectués avec le calcul automatique des émissions de CO₂.
- Visualiser des indicateurs d'impact environnemental en temps réel via des graphiques et des statistiques.

---

## 🏗️ 2. Architecture globale

Le projet est conçu avec une architecture modulaire et conteneurisée :

```
rebei-yazid-ecotrack/
├── README.md               # Documentation complète du projet
├── docker-compose.yml      # Orchestration Frontend, Backend et PostgreSQL
├── .env.example            # Gabarit des variables d'environnement
├── .dockerignore           # Exclusions de build Docker
├── /frontend               # Application Angular (Standalone, Signals, Nginx multi-stage)
├── /backend                # API REST NestJS / TypeScript + Swagger OpenAPI
├── /docs                   # Spécifications et documentation d'architecture
├── /rapport                # Rapport académique du projet
└── /presentation           # Slides pour la soutenance
```

### Stack technique
- **Frontend** : Angular (version 18/19), TypeScript, TailwindCSS / Angular Material, Signals, Reactive Forms.
- **Backend API** : NestJS / Express avec TypeScript, TypeORM, Swagger OpenAPI.
- **Base de données** : PostgreSQL 16.
- **Conteneurisation** : Docker, Docker Compose, Nginx pour le serveur frontend.

---

## 🚀 3. Lancement rapide avec Docker

### Prérequis
- [Docker](https://docs.docker.com/engine/install/) (v24+)
- [Docker Compose](https://docs.docker.com/compose/) (v2+)

### Démarrage en une seule commande

Depuis la racine du projet `rebei-yazid-ecotrack` :

```bash
# 1. Copier les variables d'environnement
cp .env.example .env

# 2. Construire et démarrer tous les conteneurs
docker compose up --build
```

### URLs d'accès

| Service | URL | Description |
| :--- | :--- | :--- |
| 🌐 **Frontend Angular** | [http://localhost:4200](http://localhost:4200) | Interface utilisateur EcoTrack |
| 📚 **Swagger UI (OpenAPI)** | [http://localhost:5000/swagger](http://localhost:5000/swagger) | Documentation interactive de l'API REST |
| 🗄️ **API REST (JSON)** | [http://localhost:5000/api](http://localhost:5000/api) | Point d'entrée de l'API |

---

## 📖 4. Documentation API (Swagger UI)

L'API est entièrement documentée selon le standard OpenAPI 3.0 via Swagger UI. Chaque point d'accès comporte une description, les paramètres attendus, les schémas de requête et les codes de réponse HTTP (200, 201, 400, 404).

### Aperçu de l'interface Swagger UI
![Swagger UI Documentation](docs/swagger-ui-preview.png)

### Les 2 Entités principales (CRUD complet)

#### 1. `Vehicles` (`/api/vehicles`)
- `GET /api/vehicles` : Liste tous les véhicules avec options de filtrage (par statut, motorisation).
- `GET /api/vehicles/:id` : Récupère les détails d'un véhicule.
- `POST /api/vehicles` : Crée un nouveau véhicule dans la flotte.
- `PUT /api/vehicles/:id` : Met à jour les informations d'un véhicule.
- `DELETE /api/vehicles/:id` : Supprime un véhicule.

#### 2. `Trips` (`/api/trips`)
- `GET /api/trips` : Liste de tous les trajets enregistrés.
- `GET /api/trips/:id` : Détail d'un trajet avec calcul carbone associé.
- `GET /api/trips/vehicle/:vehicleId` : Historique des trajets d'un véhicule précis.
- `POST /api/trips` : Ajoute un trajet (calcul automatique de `carbonEmissionKg`).
- `PUT /api/trips/:id` : Modification d'un trajet.
- `DELETE /api/trips/:id` : Suppression d'un trajet.

---

## 🎯 5. Principes Angular mis en œuvre

### Obligatoires
- [x] **Composants réutilisables** : Architecture basée sur des composants autonomes (Standalone Components) avec communication `@Input()` et `@Output()`.
- [x] **Directives et Pipes** :
  - Nouvelles directives de flux de contrôle (`@if`, `@for`).
  - **Pipe personnalisé** : `Co2FormatPipe` (affiche le CO₂ calculé avec unité `kg CO₂ eq` et coloration contextuelle selon le seuil écologique).
- [x] **Services & Injection de Dépendances** :
  - `VehicleService` : Appels HTTP et gestion des véhicules.
  - `TripService` : Logique de trajets et consommations.
  - `CarbonCalculatorService` : Algorithme de calcul d'équivalence carbone selon le type de moteur.
- [x] **Routage** : Navigation complète avec passage de paramètres (`/vehicles/:id`, `/trips/new`).
- [x] **Formulaires Réactifs & Validateurs** :
  - `ReactiveFormsModule` avec validation de formulaire.
  - **Validateur personnalisé** : `coherentTripDatesValidator` (vérifie que la date du trajet est cohérente et interdit les dates futures).
- [x] **HttpClient** : Consommation de l'API REST avec typage strict TypeScript.
- [x] **Gestion d'état avec Signals** : Utilisation des `signal()`, `computed()` et `effect()` pour la mise à jour réactive des métriques d'impact carbone sans rafraîchir la page.
- [x] **Tests unitaires** : Tests avec Jasmine/Karma (ou Jest) d'au moins un service (`CarbonCalculatorService`) et un composant (`VehicleCardComponent`).

### Bonus valorisés
- [x] **Guards** : `AuthGuard` et `RoleGuard` (protection des routes réservées aux gestionnaires de flotte).
- [x] **Interceptors** : `AuthInterceptor` (injection du Bearer Token) et `ErrorInterceptor` (gestion centralisée des erreurs HTTP avec notifications).

---

## 📊 6. Suivi de projet & Méthodologie

Le suivi des développements est piloté via **GitHub Projects** selon la méthode Kanban :
- Colonnes : `📌 Backlog`, `📝 À faire`, `🔄 En cours`, `👀 En revue`, `✅ Terminé`.
- Chaque fonctionnalité est développée sur une branche dédiée (`feature/nom-fonctionnalite`) et intégrée via une **Pull Request**.

---

## 👤 Auteur
- **Yazid REBEI** – Étudiant Développeur
