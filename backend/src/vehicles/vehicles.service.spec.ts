import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { FuelType, VehicleStatus } from '../common/constants/carbon-factors.constant';
import { Vehicle } from './entities/vehicle.entity';
import { VehiclesService } from './vehicles.service';

describe('VehiclesService', () => {
  let vehiclesService: VehiclesService;

  const mockVehicleRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn((data) => data),
    save: jest.fn((data) => Promise.resolve({ id: 1, ...data })),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VehiclesService,
        {
          provide: getRepositoryToken(Vehicle),
          useValue: mockVehicleRepository,
        },
      ],
    }).compile();

    vehiclesService = module.get<VehiclesService>(VehiclesService);
  });

  it('should normalize registration number to uppercase on create', async () => {
    mockVehicleRepository.findOne.mockResolvedValue(null);

    const created = await vehiclesService.create({
      registrationNumber: '  ab-123-cd ',
      brand: 'Renault',
      model: 'Zoe',
      fuelType: FuelType.ELECTRIC,
      manufacturingYear: 2023,
      status: VehicleStatus.AVAILABLE,
    });

    expect(created.registrationNumber).toBe('AB-123-CD');
  });

  it('should throw ConflictException when registration number already exists', async () => {
    mockVehicleRepository.findOne.mockResolvedValue({
      id: 1,
      registrationNumber: 'AB-123-CD',
    });

    await expect(
      vehiclesService.create({
        registrationNumber: 'ab-123-cd',
        brand: 'Renault',
        model: 'Zoe',
        fuelType: FuelType.ELECTRIC,
        manufacturingYear: 2023,
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('should throw NotFoundException when vehicle is missing', async () => {
    mockVehicleRepository.findOne.mockResolvedValue(null);

    await expect(vehiclesService.findOne(42)).rejects.toThrow(NotFoundException);
  });
});
