import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  DIESEL_BASELINE_FACTOR,
  FuelType,
  VehicleStatus,
  roundTo,
} from '../common/constants/carbon-factors.constant';
import { Trip } from '../trips/entities/trip.entity';
import { Vehicle } from '../vehicles/entities/vehicle.entity';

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

@Injectable()
export class StatsService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehicleRepository: Repository<Vehicle>,
    @InjectRepository(Trip)
    private readonly tripRepository: Repository<Trip>,
  ) {}

  async getSummary(): Promise<StatsSummary> {
    const [vehicles, trips] = await Promise.all([
      this.vehicleRepository.find(),
      this.tripRepository.find(),
    ]);

    const availableVehicles = vehicles.filter(
      (vehicle) => vehicle.status === VehicleStatus.AVAILABLE,
    ).length;

    const totalDistanceKm = roundTo(
      trips.reduce((sum, trip) => sum + Number(trip.distanceKm), 0),
      2,
    );

    const totalCarbonEmissionKg = roundTo(
      trips.reduce((sum, trip) => sum + Number(trip.carbonEmissionKg), 0),
      2,
    );

    const averageEmissionPerKm =
      totalDistanceKm > 0 ? roundTo(totalCarbonEmissionKg / totalDistanceKm, 3) : 0;

    const baselineDieselEmissionKg = roundTo(
      totalDistanceKm * DIESEL_BASELINE_FACTOR,
      2,
    );

    const carbonSavedKg = roundTo(
      Math.max(0, baselineDieselEmissionKg - totalCarbonEmissionKg),
      2,
    );

    const carbonSavingsPercent =
      baselineDieselEmissionKg > 0
        ? roundTo((carbonSavedKg / baselineDieselEmissionKg) * 100, 1)
        : 0;

    const breakdownByFuelType = this.buildFuelBreakdown(vehicles, trips);

    return {
      totalVehicles: vehicles.length,
      availableVehicles,
      totalTrips: trips.length,
      totalDistanceKm,
      totalCarbonEmissionKg,
      averageEmissionPerKm,
      baselineDieselEmissionKg,
      carbonSavedKg,
      carbonSavingsPercent,
      breakdownByFuelType,
    };
  }

  private buildFuelBreakdown(
    vehicles: Vehicle[],
    trips: Trip[],
  ): FuelTypeBreakdown[] {
    return Object.values(FuelType).map((fuelType) => {
      const vehiclesOfType = vehicles.filter((v) => v.fuelType === fuelType);
      const tripsOfType = trips.filter((t) => t.vehicle?.fuelType === fuelType);

      const distanceKm = roundTo(
        tripsOfType.reduce((sum, trip) => sum + Number(trip.distanceKm), 0),
        2,
      );

      const carbonEmissionKg = roundTo(
        tripsOfType.reduce((sum, trip) => sum + Number(trip.carbonEmissionKg), 0),
        2,
      );

      return {
        fuelType,
        vehicleCount: vehiclesOfType.length,
        tripCount: tripsOfType.length,
        distanceKm,
        carbonEmissionKg,
      };
    });
  }
}
