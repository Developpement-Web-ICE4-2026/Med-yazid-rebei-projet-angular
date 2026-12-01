export type FuelType = 'ELECTRIC' | 'HYBRID' | 'GASOLINE' | 'DIESEL';

export type VehicleStatus = 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE';

export interface Vehicle {
  id: number;
  registrationNumber: string;
  brand: string;
  model: string;
  fuelType: FuelType;
  manufacturingYear: number;
  status: VehicleStatus;
  createdAt: string;
}

export interface CreateVehiclePayload {
  registrationNumber: string;
  brand: string;
  model: string;
  fuelType: FuelType;
  manufacturingYear: number;
  status?: VehicleStatus;
}

export type UpdateVehiclePayload = Partial<CreateVehiclePayload>;

export interface VehicleFilters {
  fuelType?: FuelType | '';
  status?: VehicleStatus | '';
}
