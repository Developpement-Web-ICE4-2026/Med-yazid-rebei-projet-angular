# 🌱 EcoTrack – Gestion d'Empreinte Carbone et Suivi de Flotte

> **Projet individuel – Module Développement Angular**  
> **Étudiant :** REBEI Yazid  
> **Organisation GitHub :** [Developpement-Web-ICE4-2026](https://github.com/Developpement-Web-ICE4-2026) / [Angluar-ICE4](https://github.com/Angluar-ICE4)  
> **Dépôt :** `Med-yazid-rebei-projet-angular` (`rebei-yazid-ecotrack`)

---

## 📌 1. Présentation du projet

**EcoTrack** est une application web d'entreprise dédiée à la Responsabilité Sociétale des Entreprises (RSE) et à la mobilité durable. Elle permet aux gestionnaires de flotte et aux conducteurs de :
- Gérer l'inventaire des véhicules de l'entreprise (électriques, hybrides, essence, diesel).
- Enregistrer et suivre les trajets effectués avec le calcul automatique des émissions de CO₂ selon les facteurs de l'ADEME.
- Visualiser des indicateurs d'impact environnemental en temps réel via des statistiques et tableaux de bord réactifs.

---

## 🏗️ 2. Architecture globale

Le projet est conçu avec une architecture modulaire et conteneurisée :

```
rebei-yazid-ecotrack/
├── README.md               # Documentation complète du projet
├── docker-compose.yml      # Orchestration Frontend, Backend et PostgreSQL
├── .env.example            # Gabarit des variables d'environnement
├── .dockerignore           # Exclusions de build Docker
├── /frontend               # Application Angular (Standalone, Signals, Dockerfile Nginx multi-étapes)
├── /backend                # API REST NestJS / TypeScript + Swagger OpenAPI + Dockerfile
├── /docs                   # Spécifications, maquettes et Kanban
├── /rapport                # Rapport académique du projet (PDF)
└── /presentation           # Support de présentation pour la soutenance
```

### Stack technique
- **Frontend** : Angular (Standalone Components, Signals, Reactive Forms, HttpClient), TypeScript, CSS moderne.
- **Backend API** : NestJS (Node.js / Express) avec TypeScript, TypeORM, ValidationPipe (`class-validator`), Swagger OpenAPI (`/swagger`).
- **Base de données** : PostgreSQL 16.
- **Conteneurisation** : Docker, Docker Compose, Nginx (build multi-étapes pour Angular).

---

## 🚀 3. Lancement rapide avec Docker

### Prérequis
- [Docker](https://docs.docker.com/engine/install/) (v24+)
- [Docker Compose](https://docs.docker.com/compose/) (v2+)

### Démarrage en une seule commande

Depuis la racine du projet :

```bash
# 1. Optionnel : copier les variables d'environnement (des valeurs par défaut sont déjà prévues)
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

L'API est entièrement documentée selon le standard OpenAPI 3.0 via Swagger UI sur `/swagger`. Chaque point d'accès comporte une description, les paramètres attendus, les schémas de requête (DTO) et les codes de réponse HTTP (200, 201, 400, 401, 404).

### Aperçu de l'interface Swagger UI
> *La capture d'écran `docs/swagger-ui-preview.png` sera générée et intégrée dès la finalisation des endpoints CRUD.*

![Swagger UI Documentation](docs/swagger-ui-preview.png)

### Entités principales (CRUD complet)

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

## 🎯 5. Principes Angular mis en œuvre (Feuille de route)

### Obligatoires
- [ ] **Composants réutilisables** : Architecture basée sur des composants autonomes (Standalone Components) avec communication `@Input()` et `@Output()`.
- [ ] **Directives et Pipes** :
  - Directives de flux de contrôle (`@if`, `@for`).
  - **Pipe personnalisé** : `Co2FormatPipe` (affiche le CO₂ calculé avec unité `kg CO₂ eq` et niveau d'impact écologique).
- [ ] **Services & Injection de Dépendances** :
  - `VehicleService` : Appels HTTP CRUD et gestion des véhicules.
  - `TripService` : Appels HTTP CRUD et suivi des trajets.
  - `CarbonCalculatorService` : Algorithme de calcul d'équivalence carbone selon le type de motorisation.
- [ ] **Routage** : Navigation complète avec passage de paramètres (`/vehicles/:id`, `/trips/new`).
- [ ] **Formulaires Réactifs & Validateurs** :
  - `ReactiveFormsModule` avec validation de formulaire.
  - **Validateur personnalisé** : `coherentTripDatesValidator` (vérifie que la date du trajet est valide et interdit les dates futures).
- [ ] **HttpClient** : Consommation de l'API REST (CRUD complet sur `Vehicle` et `Trip`) avec typage strict TypeScript.
- [ ] **Gestion d'état avec Signals** : Utilisation de `signal()`, `computed()` et `effect()` pour la mise à jour réactive des métriques d'impact carbone.
- [ ] **Tests unitaires** : Tests unitaires d'au moins un service (`CarbonCalculatorService`) et un composant (`VehicleCardComponent`).

### Bonus valorisés
- [ ] **Guards** : `AuthGuard` et `RoleGuard` (protection des routes réservées aux gestionnaires de flotte).
- [ ] **Interceptors** : `AuthInterceptor` (injection du Bearer Token) et `ErrorInterceptor` (gestion centralisée des erreurs HTTP).

---

## 📊 6. Suivi de projet & Méthodologie

Le suivi des développements est piloté via **GitHub Projects** (`Suivi du projet - EcoTrack`) selon la méthode Kanban :
- Colonnes : `📌 Backlog`, `📝 À faire`, `🔄 En cours`, `👀 En revue`, `✅ Terminé`.
- Chaque fonctionnalité est développée sur une branche dédiée (`feature/nom-fonctionnalite`) et intégrée via des commits réguliers et une **Pull Request**.

---

## 📚 7. Sources externes & Références

Conformément aux consignes académiques, voici les sources et documentations officielles utilisées pour la conception et le développement de ce projet :
- **Angular Documentation officielle** : [https://angular.dev](https://angular.dev) (Standalone Components, Signals, Reactive Forms, HttpClient, Guards & Interceptors).
- **NestJS & OpenAPI (Swagger) Documentation** : [https://docs.nestjs.com](https://docs.nestjs.com) / [https://docs.nestjs.com/openapi/introduction](https://docs.nestjs.com/openapi/introduction).
- **TypeORM Documentation** : [https://typeorm.io](https://typeorm.io) (Modélisation des entités PostgreSQL et relations).
- **Facteurs d'émission ADEME (Base Empreinte®)** : [https://base-empreinte.ademe.fr](https://base-empreinte.ademe.fr) (Facteurs moyens d'émissions de CO₂ par kilomètre selon la motorisation).
- **Docker & Nginx Documentation** : [https://docs.docker.com](https://docs.docker.com) (Conteneurisation multi-étapes et Docker Compose).

---

## 👤 Auteur
- **Yazid REBEI** – Étudiant Développeur
