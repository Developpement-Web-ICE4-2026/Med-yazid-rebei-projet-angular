import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  FuelType,
  VehicleStatus,
  calculateCarbonEmission,
} from '../constants/carbon-factors.constant';
import { Trip } from '../../trips/entities/trip.entity';
import { Vehicle } from '../../vehicles/entities/vehicle.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehicleRepository: Repository<Vehicle>,
    @InjectRepository(Trip)
    private readonly tripRepository: Repository<Trip>,
  ) {}

  async onModuleInit(): Promise<void> {
    const existingVehicles = await this.vehicleRepository.count();
    if (existingVehicles > 0) {
      return;
    }

    const vehicles = await this.vehicleRepository.save(
      this.vehicleRepository.create([
        {
          registrationNumber: 'TN-101-ECO',
          brand: 'Tesla',
          model: 'Model 3',
          fuelType: FuelType.ELECTRIC,
          manufacturingYear: 2024,
          status: VehicleStatus.AVAILABLE,
        },
        {
          registrationNumber: 'TN-204-EV',
          brand: 'Renault',
          model: 'Megane E-Tech',
          fuelType: FuelType.ELECTRIC,
          manufacturingYear: 2023,
          status: VehicleStatus.IN_USE,
        },
        {
          registrationNumber: 'TN-318-HYB',
          brand: 'Toyota',
          model: 'Corolla Hybrid',
          fuelType: FuelType.HYBRID,
          manufacturingYear: 2022,
          status: VehicleStatus.AVAILABLE,
        },
        {
          registrationNumber: 'TN-450-DSL',
          brand: 'Peugeot',
          model: 'Partner',
          fuelType: FuelType.DIESEL,
          manufacturingYear: 2021,
          status: VehicleStatus.MAINTENANCE,
        },
      ]),
    );

    const [tesla, megane, toyota, peugeot] = vehicles;

    const sampleTrips = [
      {
        vehicle: tesla,
        vehicleId: tesla.id,
        driverName: 'Yazid Rebei',
        departureLocation: 'Tunis Lac 2',
        destinationLocation: 'Sousse Technopole',
        distanceKm: 142,
        tripDate: new Date('2026-11-20T08:30:00Z'),
        purpose: 'Audit énergétique site client',
      },
      {
        vehicle: megane,
        vehicleId: megane.id,
        driverName: 'Karim Benali',
        departureLocation: 'Tunis Centre',
        destinationLocation: 'Bizerte Port',
        distanceKm: 68,
        tripDate: new Date('2026-11-23T14:00:00Z'),
        purpose: 'Livraison capteurs IoT',
      },
      {
        vehicle: toyota,
        vehicleId: toyota.id,
        driverName: 'Sarra Trabelsi',
        departureLocation: 'Ariana Technopark',
        destinationLocation: 'Nabeul Centre',
        distanceKm: 75,
        tripDate: new Date('2026-11-25T10:15:00Z'),
        purpose: 'Réunion partenaire RSE',
      },
      {
        vehicle: peugeot,
        vehicleId: peugeot.id,
        driverName: 'Karim Benali',
        departureLocation: 'Ben Arous Dépôt',
        destinationLocation: 'Sfax Zone Industrielle',
        distanceKm: 265,
        tripDate: new Date('2026-11-27T07:00:00Z'),
        purpose: 'Transport équipement logistique',
      },
      {
        vehicle: tesla,
        vehicleId: tesla.id,
        driverName: 'Yazid Rebei',
        departureLocation: 'Tunis Lac 2',
        destinationLocation: 'Hammamet Sud',
        distanceKm: 64,
        tripDate: new Date('2026-11-29T09:45:00Z'),
        purpose: 'Déplacement conférence mobilité verte',
      },
    ];

    const tripsToInsert = sampleTrips.map((trip) =>
      this.tripRepository.create({
        ...trip,
        carbonEmissionKg: calculateCarbonEmission(
          trip.distanceKm,
          trip.vehicle.fuelType,
        ),
      }),
    );

    await this.tripRepository.save(tripsToInsert);
  }
}
