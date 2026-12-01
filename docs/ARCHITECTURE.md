# 📐 Spécifications Techniques et Architecture – EcoTrack

---

## 1. Modèle Conceptuel de Données (MCD / Entités)

### Entité 1 : `Vehicle` (Véhicule)
| Attribut | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID / number | Identifiant unique (Clé primaire) |
| `registrationNumber` | string | Numéro d'immatriculation unique (ex: "AB-123-CD") |
| `brand` | string | Marque (ex: "Renault", "Tesla", "Peugeot") |
| `model` | string | Modèle (ex: "Zoe", "Model 3", "208") |
| `fuelType` | enum | `ELECTRIC`, `HYBRID`, `DIESEL`, `GASOLINE` |
| `manufacturingYear` | number | Année de fabrication (ex: 2022) |
| `status` | enum | `AVAILABLE`, `IN_USE`, `MAINTENANCE` |
| `createdAt` | DateTime | Date d'ajout au parc |

### Entité 2 : `Trip` (Trajet / Log Carbone)
| Attribut | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID / number | Identifiant unique (Clé primaire) |
| `vehicleId` | Foreign Key | Référence vers le véhicule associé |
| `driverName` | string | Nom du conducteur ayant effectué le trajet |
| `departureLocation` | string | Ville ou adresse de départ |
| `destinationLocation` | string | Ville ou adresse d'arrivée |
| `distanceKm` | number | Distance parcourue en kilomètres |
| `tripDate` | Date | Date et heure de réalisation du trajet |
| `carbonEmissionKg` | number | Émission de CO₂ calculée (en kg CO₂ eq) |
| `purpose` | string | Motif du trajet (ex: "Livraison client", "Intervention") |

### Entité 3 (Bonus Authentification & Rôles) : `User` (Utilisateur)
Pour supporter les bonus `AuthGuard`, `RoleGuard` et `AuthInterceptor`, le système gère deux profils d'utilisateurs :
| Attribut | Type | Description |
| :--- | :--- | :--- |
| `id` | number | Identifiant unique |
| `email` | string | Email professionnel (ex: `manager@ecotrack.com`, `driver@ecotrack.com`) |
| `name` | string | Nom complet de l'utilisateur |
| `role` | enum | `MANAGER` (accès complet CRUD flotte & trajets) ou `DRIVER` (consultation & saisie de trajets) |

---

## 2. Règle Métier : Calcul d'empreinte carbone

L'émission de CO₂ est calculée automatiquement par l'API lors de l'enregistrement d'un trajet selon les facteurs officiels de l'ADEME :

$$ \text{CO}_2 \, (\text{kg}) = \text{Distance} \, (\text{km}) \times \text{Facteur d'émission} \, (\text{kg CO}_2 / \text{km}) $$

| Type de motorisation | Facteur moyen ADEME (kg CO₂ / km) |
| :--- | :--- |
| **Électrique (`ELECTRIC`)** | `0.020` (mix énergétique moyen) |
| **Hybride (`HYBRID`)** | `0.110` |
| **Essence (`GASOLINE`)** | `0.192` |
| **Diesel (`DIESEL`)** | `0.215` |

> **Économie carbone estimée** : Comparaison automatique entre les émissions réelles de la flotte et un scénario de référence 100 % thermique Diesel (`0.215 kg CO₂ / km`).

---

## 3. Endpoints de l'API REST (Documentés sur `/swagger`)

### Authentification (`/api/auth`)
- `POST /api/auth/login` : Authentifie un utilisateur (`MANAGER` ou `DRIVER`) et retourne un jeton JWT Bearer ainsi que le profil utilisateur.
- `GET /api/auth/profile` : Retourne le profil de l'utilisateur connecté à partir du Bearer Token.

### Véhicules (`/api/vehicles`) — *CRUD Complet*
- `GET /api/vehicles` : Récupérer tous les véhicules (avec filtres optionnels `?fuelType=...&status=...`)
- `GET /api/vehicles/:id` : Récupérer un véhicule par son ID
- `POST /api/vehicles` : Ajouter un véhicule dans la flotte
- `PUT /api/vehicles/:id` : Mettre à jour un véhicule existant
- `DELETE /api/vehicles/:id` : Supprimer un véhicule

### Trajets (`/api/trips`) — *CRUD Complet*
- `GET /api/trips` : Récupérer tous les trajets avec les détails du véhicule associé
- `GET /api/trips/:id` : Récupérer un trajet par son ID
- `GET /api/trips/vehicle/:vehicleId` : Récupérer l'historique des trajets d'un véhicule donné
- `POST /api/trips` : Enregistrer un trajet (calcule automatiquement `carbonEmissionKg`)
- `PUT /api/trips/:id` : Mettre à jour un trajet (recalcule automatiquement `carbonEmissionKg`)
- `DELETE /api/trips/:id` : Supprimer un trajet

### Statistiques & Dashboard (`/api/stats`)
- `GET /api/stats/summary` : Total de km parcourus, total d'émissions de CO₂, moyenne par km, répartition par motorisation et économies de CO₂ par rapport à une flotte 100 % thermique.

---

## 4. Maquettes fonctionnelles (Wireframes UI)

```
+-----------------------------------------------------------------------+
| 🌱 EcoTrack   [Dashboard]  [Flotte Véhicules]  [Trajets CO₂]  (Profil)|
+-----------------------------------------------------------------------+
| 📊 TABLEAU DE BORD RSE & EMPREINTE CARBONE                            |
| +-------------------+ +-------------------+ +-----------------------+ |
| | 🚗 Flotte Active  | | 🌍 Émissions CO₂  | | 🌱 CO₂ Économisé      | |
| |    12 Véhicules   | |   142.8 kg CO₂ eq | |   -68.4 kg vs Diesel  | |
| +-------------------+ +-------------------+ +-----------------------+ |
|                                                                       |
| Filtres rapides (Signals) : [Tous] [Électrique] [Hybride] [Thermique] |
| +-------------------------------------------------------------------+ |
| | Carte Véhicule (@Input / @Output)                                 | |
| | [Tesla Model 3] - AB-123-CD | 🟢 ELECTRIC | Statut: AVAILABLE     | |
| | [Voir Trajets]  [Modifier]  [Supprimer]                           | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```
