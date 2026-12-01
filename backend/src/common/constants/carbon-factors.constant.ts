export enum FuelType {
  ELECTRIC = 'ELECTRIC',
  HYBRID = 'HYBRID',
  GASOLINE = 'GASOLINE',
  DIESEL = 'DIESEL',
}

export enum VehicleStatus {
  AVAILABLE = 'AVAILABLE',
  IN_USE = 'IN_USE',
  MAINTENANCE = 'MAINTENANCE',
}

export enum UserRole {
  MANAGER = 'MANAGER',
  DRIVER = 'DRIVER',
}

export const ADEME_EMISSION_FACTORS: Record<FuelType, number> = {
  [FuelType.ELECTRIC]: 0.02,
  [FuelType.HYBRID]: 0.11,
  [FuelType.GASOLINE]: 0.192,
  [FuelType.DIESEL]: 0.215,
};

export const DIESEL_BASELINE_FACTOR = ADEME_EMISSION_FACTORS[FuelType.DIESEL];

export function roundTo(value: number, decimals = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

export function calculateCarbonEmission(distanceKm: number, fuelType: FuelType): number {
  const factor = ADEME_EMISSION_FACTORS[fuelType];
  return roundTo(distanceKm * factor, 3);
}
