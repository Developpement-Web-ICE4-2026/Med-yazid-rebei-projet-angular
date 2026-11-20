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

---

## 3. Endpoints de l'API REST

### Véhicules (`/api/vehicles`)
- `GET /api/vehicles` : Récupérer tous les véhicules (avec filtres optionnels `?fuelType=...&status=...`)
- `GET /api/vehicles/:id` : Récupérer un véhicule par son ID
- `POST /api/vehicles` : Ajouter un véhicule
- `PUT /api/vehicles/:id` : Mettre à jour un véhicule
- `DELETE /api/vehicles/:id` : Supprimer un véhicule

### Trajets (`/api/trips`)
- `GET /api/trips` : Récupérer tous les trajets
- `GET /api/trips/:id` : Récupérer un trajet par son ID
- `GET /api/trips/vehicle/:vehicleId` : Récupérer l'historique des trajets d'un véhicule donné
- `POST /api/trips` : Enregistrer un trajet (calcule automatiquement l'émission de CO₂)
- `PUT /api/trips/:id` : Mettre à jour un trajet
- `DELETE /api/trips/:id` : Supprimer un trajet

### Statistiques & Dashboard (`/api/stats`)
- `GET /api/stats/summary` : Total de km parcourus, total d'émissions de CO₂, économies par rapport à une flotte 100% thermique.
