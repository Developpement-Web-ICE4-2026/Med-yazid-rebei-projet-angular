import { Injectable } from '@angular/core';
import { FuelType } from '../models/vehicle.model';

export type EmissionSeverity = 'low' | 'medium' | 'high';

@Injectable({
  providedIn: 'root',
})
export class CarbonCalculatorService {
  private readonly emissionFactors: Record<FuelType, number> = {
    ELECTRIC: 0.02,
    HYBRID: 0.11,
    GASOLINE: 0.192,
    DIESEL: 0.215,
  };

  getEmissionFactor(fuelType: FuelType): number {
    return this.emissionFactors[fuelType] ?? this.emissionFactors.DIESEL;
  }

  calculateEmissionKg(distanceKm: number, fuelType: FuelType): number {
    if (distanceKm <= 0 || Number.isNaN(distanceKm)) {
      return 0;
    }

    const factor = this.getEmissionFactor(fuelType);
    return Math.round(distanceKm * factor * 1000) / 1000;
  }

  calculateDieselSavingsKg(distanceKm: number, fuelType: FuelType): number {
    if (distanceKm <= 0 || Number.isNaN(distanceKm)) {
      return 0;
    }

    const dieselEmission = this.calculateEmissionKg(distanceKm, 'DIESEL');
    const actualEmission = this.calculateEmissionKg(distanceKm, fuelType);
    return Math.max(0, Math.round((dieselEmission - actualEmission) * 1000) / 1000);
  }

  getSeverityLevel(carbonEmissionKg: number): EmissionSeverity {
    if (carbonEmissionKg < 10) {
      return 'low';
    }
    if (carbonEmissionKg <= 30) {
      return 'medium';
    }
    return 'high';
  }
}
