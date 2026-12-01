import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import {
  FuelType,
  VehicleStatus,
  calculateCarbonEmission,
} from '../common/constants/carbon-factors.constant';
import { VehiclesService } from '../vehicles/vehicles.service';
import { Trip } from './entities/trip.entity';
import { TripsService } from './trips.service';

describe('TripsService & ADEME Carbon Calculation', () => {
  let tripsService: TripsService;

  const mockVehicle = {
    id: 1,
    registrationNumber: 'TN-101-ECO',
    brand: 'Tesla',
    model: 'Model 3',
    fuelType: FuelType.ELECTRIC,
    manufacturingYear: 2024,
    status: VehicleStatus.AVAILABLE,
    createdAt: new Date(),
    trips: [],
  };

  const mockTripRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn((data) => data),
    save: jest.fn((data) => Promise.resolve({ id: 10, ...data })),
    remove: jest.fn(),
  };

  const mockVehiclesService = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TripsService,
        {
          provide: getRepositoryToken(Trip),
          useValue: mockTripRepository,
        },
        {
          provide: VehiclesService,
          useValue: mockVehiclesService,
        },
      ],
    }).compile();

    tripsService = module.get<TripsService>(TripsService);
  });

  it('should compute ADEME emissions accurately per fuel type', () => {
    expect(calculateCarbonEmission(100, FuelType.ELECTRIC)).toBe(2);
    expect(calculateCarbonEmission(100, FuelType.HYBRID)).toBe(11);
    expect(calculateCarbonEmission(100, FuelType.GASOLINE)).toBe(19.2);
    expect(calculateCarbonEmission(100, FuelType.DIESEL)).toBe(21.5);
  });

  it('should calculate carbonEmissionKg automatically when creating a trip', async () => {
    mockVehiclesService.findOne.mockResolvedValue(mockVehicle);
    mockTripRepository.findOne.mockResolvedValue({
      id: 10,
      vehicleId: 1,
      driverName: 'Yazid Rebei',
      departureLocation: 'Tunis',
      destinationLocation: 'Sousse',
      distanceKm: 150,
      tripDate: new Date('2026-11-28T09:00:00.000Z'),
      carbonEmissionKg: 3,
      purpose: 'Mission client',
      vehicle: mockVehicle,
    });

    const result = await tripsService.create({
      vehicleId: 1,
      driverName: 'Yazid Rebei',
      departureLocation: 'Tunis',
      destinationLocation: 'Sousse',
      distanceKm: 150,
      tripDate: '2026-11-28T09:00:00.000Z',
      purpose: 'Mission client',
    });

    expect(mockTripRepository.create).toHaveBeenCalledWith(
      expect.objectContaining({
        distanceKm: 150,
        carbonEmissionKg: 3,
      }),
    );
    expect(result.carbonEmissionKg).toBe(3);
  });

  it('should reject a trip date in the future', async () => {
    mockVehiclesService.findOne.mockResolvedValue(mockVehicle);
    const futureDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

    await expect(
      tripsService.create({
        vehicleId: 1,
        driverName: 'Yazid Rebei',
        departureLocation: 'Tunis',
        destinationLocation: 'Sfax',
        distanceKm: 270,
        tripDate: futureDate,
        purpose: 'Livraison',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('should throw NotFoundException when trip does not exist', async () => {
    mockTripRepository.findOne.mockResolvedValue(null);

    await expect(tripsService.findOne(999)).rejects.toThrow(NotFoundException);
  });
});
