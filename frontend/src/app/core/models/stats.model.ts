import { FuelType } from './vehicle.model';

export interface FuelTypeBreakdown {
  fuelType: FuelType;
  vehicleCount: number;
  tripCount: number;
  distanceKm: number;
  carbonEmissionKg: number;
}

export interface StatsSummary {
  totalVehicles: number;
  availableVehicles: number;
  totalTrips: number;
  totalDistanceKm: number;
  totalCarbonEmissionKg: number;
  averageEmissionPerKm: number;
  baselineDieselEmissionKg: number;
  carbonSavedKg: number;
  carbonSavingsPercent: number;
  breakdownByFuelType: FuelTypeBreakdown[];
}
