# 📋 Guide de configuration du Kanban GitHub Projects

Ce document contient l'ensemble des Issues (tâches) prêtes à être créées dans votre projet GitHub Projects intitulé :  
**`Suivi du projet - EcoTrack`**

---

## 🏗️ Structure des Colonnes

1. 📌 **Backlog**
2. 📝 **À faire**
3. 🔄 **En cours**
4. 👀 **En revue**
5. ✅ **Terminé**

---

## 📌 Liste des Issues à créer

### Colonne : ✅ Terminé (ou 🔄 En cours)
- [x] **[SETUP] Initialisation du dépôt et de l'architecture du projet**
  - *Description* : Création de l'arborescence officielle (`/frontend`, `/backend`, `/docs`, `/rapport`, `/presentation`), `.env.example`, `.dockerignore`, `README.md`.
  - *Responsable* : Yazid Rebei
  - *Label* : `enhancement`, `documentation`

- [x] **[DOC] Rédaction du cahier des charges et architecture technique**
  - *Description* : Définition des entités `Vehicle` et `Trip`, spécifications des endpoints REST et règles de calcul CO₂.
  - *Label* : `documentation`

### Colonne : 📝 À faire
- [ ] **[BACKEND] Mise en place de l'API REST avec NestJS et Swagger UI**
  - *Description* : Configuration du serveur, activation de Swagger sur `/swagger`, connexion PostgreSQL avec TypeORM.
  - *Label* : `backend`, `api`

- [ ] **[BACKEND] Implémentation du CRUD complet pour l'entité `Vehicle`**
  - *Description* : Contrôleur, service, validation des DTO (`class-validator`) et documentation des réponses HTTP dans Swagger.
  - *Label* : `backend`

- [ ] **[BACKEND] Implémentation du CRUD complet pour l'entité `Trip` avec calcul CO₂**
  - *Description* : Création des trajets, liaison relationnelle avec `Vehicle`, logique de calcul d'émission selon le type de carburant.
  - *Label* : `backend`

- [ ] **[FRONTEND] Initialisation du projet Angular avec Standalone Components & Routing**
  - *Description* : Mise en place de la navigation (Dashboard, Véhicules, Trajets), intégration du design system.
  - *Label* : `frontend`

- [ ] **[FRONTEND] Services HTTP & gestion d'état avec Signals**
  - *Description* : Création de `VehicleService` et `TripService`, utilisation de `signal()` et `computed()` pour les statistiques d'impact carbone.
  - *Label* : `frontend`, `signals`

- [ ] **[FRONTEND] Pipe personnalisé `Co2FormatPipe`**
  - *Description* : Pipe pour afficher le formatage des émissions en `kg CO₂ eq` avec indicateurs de sévérité.
  - *Label* : `frontend`

- [ ] **[FRONTEND] Formulaires réactifs & Validateur personnalisé**
  - *Description* : Formulaire d'ajout de trajet avec validation stricte et validateur `coherentTripDatesValidator`.
  - *Label* : `frontend`, `forms`

- [ ] **[FRONTEND] Bonus : Guards & Interceptors**
  - *Description* : `AuthGuard` pour sécuriser les routes et `ErrorInterceptor` pour la notification des erreurs serveur.
  - *Label* : `bonus`, `security`

- [ ] **[TESTS] Rédaction des tests unitaires Frontend et Backend**
  - *Description* : Tests unitaires d'un service (`CarbonCalculatorService`) et d'un composant Angular.
  - *Label* : `testing`

- [ ] **[DOCKER] Configuration des Dockerfiles et du docker-compose.yml**
  - *Description* : Build multi-étape pour le frontend Angular (Nginx) et conteneurisation de l'API et de la base de données.
  - *Label* : `devops`, `docker`

- [ ] **[LIVRABLE] Rédaction du rapport final (PDF) et support de présentation**
  - *Description* : Finalisation du document de synthèse et des slides de démonstration pour la soutenance.
  - *Label* : `documentation`
