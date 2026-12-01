import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { FuelType, VehicleStatus } from '../../common/constants/carbon-factors.constant';
import { Trip } from '../../trips/entities/trip.entity';

@Entity('vehicles')
export class Vehicle {
  @ApiProperty({ example: 1, description: 'Identifiant unique du véhicule' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'AB-123-CD', description: 'Numéro d’immatriculation unique' })
  @Column({ unique: true, length: 30 })
  registrationNumber: string;

  @ApiProperty({ example: 'Tesla', description: 'Marque du véhicule' })
  @Column({ length: 80 })
  brand: string;

  @ApiProperty({ example: 'Model 3', description: 'Modèle du véhicule' })
  @Column({ length: 80 })
  model: string;

  @ApiProperty({ enum: FuelType, example: FuelType.ELECTRIC, description: 'Type de motorisation' })
  @Column({ type: 'enum', enum: FuelType })
  fuelType: FuelType;

  @ApiProperty({ example: 2023, description: 'Année de fabrication' })
  @Column({ type: 'int' })
  manufacturingYear: number;

  @ApiProperty({
    enum: VehicleStatus,
    example: VehicleStatus.AVAILABLE,
    description: 'Statut actuel du véhicule',
  })
  @Column({ type: 'enum', enum: VehicleStatus, default: VehicleStatus.AVAILABLE })
  status: VehicleStatus;

  @ApiProperty({ description: 'Date d’ajout du véhicule au parc' })
  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Trip, (trip) => trip.vehicle)
  trips: Trip[];
}
