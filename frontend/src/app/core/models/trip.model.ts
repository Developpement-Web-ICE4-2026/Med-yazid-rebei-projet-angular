import { Vehicle } from './vehicle.model';

export interface Trip {
  id: number;
  vehicleId: number;
  vehicle?: Vehicle;
  driverName: string;
  departureLocation: string;
  destinationLocation: string;
  distanceKm: number;
  tripDate: string;
  carbonEmissionKg: number;
  purpose: string;
  createdAt?: string;
}

export interface CreateTripPayload {
  vehicleId: number;
  driverName: string;
  departureLocation: string;
  destinationLocation: string;
  distanceKm: number;
  tripDate: string;
  purpose: string;
}

export type UpdateTripPayload = Partial<CreateTripPayload>;
