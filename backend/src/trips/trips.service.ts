import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { calculateCarbonEmission } from '../common/constants/carbon-factors.constant';
import { VehiclesService } from '../vehicles/vehicles.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { Trip } from './entities/trip.entity';

@Injectable()
export class TripsService {
  constructor(
    @InjectRepository(Trip)
    private readonly tripRepository: Repository<Trip>,
    private readonly vehiclesService: VehiclesService,
  ) {}

  async findAll(): Promise<Trip[]> {
    return this.tripRepository.find({
      order: { tripDate: 'DESC', id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Trip> {
    const trip = await this.tripRepository.findOne({ where: { id } });

    if (!trip) {
      throw new NotFoundException(`Trajet #${id} introuvable.`);
    }

    return trip;
  }

  async findByVehicle(vehicleId: number): Promise<Trip[]> {
    await this.vehiclesService.findOne(vehicleId);

    return this.tripRepository.find({
      where: { vehicleId },
      order: { tripDate: 'DESC', id: 'DESC' },
    });
  }

  async create(dto: CreateTripDto): Promise<Trip> {
    const vehicle = await this.vehiclesService.findOne(dto.vehicleId);
    const parsedDate = this.parseAndValidateTripDate(dto.tripDate);
    const carbonEmissionKg = calculateCarbonEmission(dto.distanceKm, vehicle.fuelType);

    const trip = this.tripRepository.create({
      ...dto,
      tripDate: parsedDate,
      carbonEmissionKg,
      vehicle,
    });

    const savedTrip = await this.tripRepository.save(trip);
    return this.findOne(savedTrip.id);
  }

  async update(id: number, dto: UpdateTripDto): Promise<Trip> {
    const existingTrip = await this.findOne(id);
    const targetVehicleId = dto.vehicleId ?? existingTrip.vehicleId;
    const targetVehicle = await this.vehiclesService.findOne(targetVehicleId);
    const targetDistance = dto.distanceKm ?? existingTrip.distanceKm;

    const targetDate = dto.tripDate
      ? this.parseAndValidateTripDate(dto.tripDate)
      : existingTrip.tripDate;

    const carbonEmissionKg = calculateCarbonEmission(
      targetDistance,
      targetVehicle.fuelType,
    );

    Object.assign(existingTrip, dto, {
      vehicleId: targetVehicle.id,
      vehicle: targetVehicle,
      tripDate: targetDate,
      carbonEmissionKg,
    });

    const updatedTrip = await this.tripRepository.save(existingTrip);
    return this.findOne(updatedTrip.id);
  }

  async remove(id: number): Promise<{ message: string; deletedId: number }> {
    const trip = await this.findOne(id);
    await this.tripRepository.remove(trip);

    return {
      message: `Trajet #${id} supprimé avec succès.`,
      deletedId: id,
    };
  }

  private parseAndValidateTripDate(dateInput: string): Date {
    const parsedDate = new Date(dateInput);

    if (Number.isNaN(parsedDate.getTime())) {
      throw new BadRequestException('La date du trajet est invalide.');
    }

    if (parsedDate.getTime() > Date.now() + 60_000) {
      throw new BadRequestException(
        'La date du trajet ne peut pas être située dans le futur.',
      );
    }

    return parsedDate;
  }
}
