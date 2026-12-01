# 📋 Guide de configuration du Kanban GitHub Projects

Ce document contient l'ensemble des Issues (tâches) du projet GitHub Projects intitulé :  
**`Suivi du projet - EcoTrack`**

---

## 🏗️ Structure des Colonnes

1. 📌 **Backlog**
2. 📝 **À faire**
3. 🔄 **En cours**
4. 👀 **En revue**
5. ✅ **Terminé**

---

## 📌 Liste des Issues (avec Responsable, Description, Date limite, État)

### Colonne : ✅ Terminé
- [x] **[SETUP] Initialisation du dépôt et de l'architecture du projet**
  - *Responsable* : Yazid Rebei
  - *Description* : Création de l'arborescence officielle (`/frontend`, `/backend`, `/docs`, `/rapport`, `/presentation`), `.env.example`, `.dockerignore`, `README.md`.
  - *Date limite* : Semaine 1
  - *État* : ✅ Terminé
  - *Label* : `enhancement`, `documentation`

- [x] **[DOC] Cahier des charges, maquettes et conception technique**
  - *Responsable* : Yazid Rebei
  - *Description* : Définition des entités `Vehicle`, `Trip` et `User`, maquettes fonctionnelles (wireframes), spécifications des endpoints REST et règles de calcul CO₂ ADEME.
  - *Date limite* : Semaine 2
  - *État* : ✅ Terminé
  - *Label* : `documentation`, `design`

- [x] **[BACKEND] Mise en place de l'API REST avec NestJS, TypeORM et Swagger UI**
  - *Responsable* : Yazid Rebei
  - *Description* : Configuration du serveur NestJS sur le port 5000, activation de Swagger OpenAPI sur `/swagger`, connexion PostgreSQL avec TypeORM et endpoint de santé.
  - *Date limite* : Semaine 3
  - *État* : ✅ Terminé
  - *Label* : `backend`, `api`

- [x] **[BACKEND] Implémentation du CRUD complet pour l'entité `Vehicle`**
  - *Responsable* : Yazid Rebei
  - *Description* : Entité TypeORM, contrôleur, service, validation des DTO (`class-validator`) et documentation complète des réponses HTTP (200, 201, 400, 404) dans Swagger.
  - *Date limite* : Semaine 4
  - *État* : ✅ Terminé
  - *Label* : `backend`

- [x] **[BACKEND] Implémentation du CRUD complet pour l'entité `Trip` avec calcul CO₂**
  - *Responsable* : Yazid Rebei
  - *Description* : Création des trajets, liaison relationnelle avec `Vehicle`, logique de calcul d'émission selon le type de motorisation et endpoint de statistiques `/api/stats/summary`.
  - *Date limite* : Semaine 5
  - *État* : ✅ Terminé
  - *Label* : `backend`

- [x] **[BACKEND] Authentification JWT pour supporter les Guards & Interceptors**
  - *Responsable* : Yazid Rebei
  - *Description* : Endpoint `/api/auth/login` avec profils `MANAGER` et `DRIVER` et génération de token Bearer pour les bonus Angular.
  - *Date limite* : Semaine 5
  - *État* : ✅ Terminé
  - *Label* : `backend`, `security`

- [x] **[FRONTEND] Initialisation du projet Angular avec Standalone Components & Routing**
  - *Responsable* : Yazid Rebei
  - *Description* : Mise en place de la navigation avec paramètres (`/dashboard`, `/vehicles`, `/vehicles/:id`, `/trips`, `/trips/new`, `/login`).
  - *Date limite* : Semaine 6
  - *État* : ✅ Terminé
  - *Label* : `frontend`

- [x] **[FRONTEND] Services HTTP & gestion d'état réactive avec Signals**
  - *Responsable* : Yazid Rebei
  - *Description* : Création de `VehicleService`, `TripService`, `CarbonCalculatorService`, utilisation de `signal()`, `computed()` et `toSignal()` pour les indicateurs d'impact carbone.
  - *Date limite* : Semaine 7
  - *État* : ✅ Terminé
  - *Label* : `frontend`, `signals`

- [x] **[FRONTEND] Composants réutilisables (`@Input` / `@Output`) & Pipe personnalisé `Co2FormatPipe`**
  - *Responsable* : Yazid Rebei
  - *Description* : Composants `VehicleCardComponent`, `StatCardComponent`, `FuelBadgeComponent`, filtres avec `@if` / `@for`, et pipe `Co2FormatPipe` pour formater les émissions en `kg CO₂ eq`.
  - *Date limite* : Semaine 8
  - *État* : ✅ Terminé
  - *Label* : `frontend`

- [x] **[FRONTEND] Formulaires réactifs & Validateur personnalisé**
  - *Responsable* : Yazid Rebei
  - *Description* : Formulaires réactifs de création/édition de véhicule et de trajet avec validation stricte et validateur personnalisé `coherentTripDatesValidator`.
  - *Date limite* : Semaine 9
  - *État* : ✅ Terminé
  - *Label* : `frontend`, `forms`

- [x] **[FRONTEND] Bonus : Guards (`authGuard`, `roleGuard`) & Interceptors (`authInterceptor`, `errorInterceptor`)**
  - *Responsable* : Yazid Rebei
  - *Description* : Protection des routes de gestion de flotte et injection automatique du Bearer Token avec gestion centralisée des erreurs HTTP.
  - *Date limite* : Semaine 10
  - *État* : ✅ Terminé
  - *Label* : `bonus`, `security`

- [x] **[TESTS] Rédaction des tests unitaires Frontend et Backend**
  - *Responsable* : Yazid Rebei
  - *Description* : Tests unitaires de `CarbonCalculatorService`, `VehicleCardComponent`, `Co2FormatPipe`, `coherentTripDatesValidator` (Vitest) et des services NestJS (Jest).
  - *Date limite* : Semaine 11
  - *État* : ✅ Terminé
  - *Label* : `testing`

- [x] **[DOCKER] Configuration des Dockerfiles multi-étapes et du `docker-compose.yml`**
  - *Responsable* : Yazid Rebei
  - *Description* : Build multi-étapes Node + Nginx pour le frontend Angular, Dockerfile pour l'API NestJS, orchestration avec PostgreSQL et vérification via `docker compose up --build`.
  - *Date limite* : Semaine 11
  - *État* : ✅ Terminé
  - *Label* : `devops`, `docker`

### Colonne : 📝 À faire

- [ ] **[LIVRABLE] Rédaction du rapport final (PDF), support de présentation et préparation soutenance**
  - *Responsable* : Yazid Rebei
  - *Description* : Finalisation du rapport PDF, des slides de présentation, capture Swagger UI dans le README et répétition de la démonstration Docker pour la soutenance individuelle.
  - *Date limite* : Semaine 12
  - *État* : 📝 À faire
  - *Label* : `documentation`, `soutenance`
