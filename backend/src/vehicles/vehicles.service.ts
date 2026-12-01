import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { Vehicle } from './entities/vehicle.entity';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { FilterVehicleDto } from './dto/filter-vehicle.dto';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehicleRepository: Repository<Vehicle>,
  ) {}

  async findAll(filters: FilterVehicleDto = {}): Promise<Vehicle[]> {
    const where: FindOptionsWhere<Vehicle> = {};

    if (filters.fuelType) {
      where.fuelType = filters.fuelType;
    }

    if (filters.status) {
      where.status = filters.status;
    }

    return this.vehicleRepository.find({
      where,
      order: { createdAt: 'DESC', id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Vehicle> {
    const vehicle = await this.vehicleRepository.findOne({ where: { id } });

    if (!vehicle) {
      throw new NotFoundException(`Véhicule #${id} introuvable.`);
    }

    return vehicle;
  }

  async create(dto: CreateVehicleDto): Promise<Vehicle> {
    const normalizedRegistration = dto.registrationNumber.trim().toUpperCase();
    await this.ensureUniqueRegistration(normalizedRegistration);

    const vehicle = this.vehicleRepository.create({
      ...dto,
      registrationNumber: normalizedRegistration,
    });

    return this.vehicleRepository.save(vehicle);
  }

  async update(id: number, dto: UpdateVehicleDto): Promise<Vehicle> {
    const vehicle = await this.findOne(id);
    const updatedFields: UpdateVehicleDto = { ...dto };

    if (dto.registrationNumber) {
      const normalizedRegistration = dto.registrationNumber.trim().toUpperCase();

      if (normalizedRegistration !== vehicle.registrationNumber) {
        await this.ensureUniqueRegistration(normalizedRegistration);
      }

      updatedFields.registrationNumber = normalizedRegistration;
    }

    Object.assign(vehicle, updatedFields);
    return this.vehicleRepository.save(vehicle);
  }

  async remove(id: number): Promise<{ message: string; deletedId: number }> {
    const vehicle = await this.findOne(id);
    await this.vehicleRepository.remove(vehicle);

    return {
      message: `Véhicule ${vehicle.registrationNumber} supprimé avec succès.`,
      deletedId: id,
    };
  }

  private async ensureUniqueRegistration(registrationNumber: string): Promise<void> {
    const existing = await this.vehicleRepository.findOne({
      where: { registrationNumber },
    });

    if (existing) {
      throw new ConflictException(
        `Un véhicule avec l’immatriculation "${registrationNumber}" existe déjà.`,
      );
    }
  }
}
