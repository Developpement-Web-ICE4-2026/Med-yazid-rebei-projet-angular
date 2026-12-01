import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Vehicle } from '../../vehicles/entities/vehicle.entity';

@Entity('trips')
export class Trip {
  @ApiProperty({ example: 1, description: 'Identifiant unique du trajet' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 1, description: 'Identifiant du véhicule utilisé' })
  @Column()
  vehicleId: number;

  @ApiProperty({ type: () => Vehicle, description: 'Détails du véhicule associé' })
  @ManyToOne(() => Vehicle, (vehicle) => vehicle.trips, {
    onDelete: 'CASCADE',
    eager: true,
  })
  @JoinColumn({ name: 'vehicleId' })
  vehicle: Vehicle;

  @ApiProperty({ example: 'Karim Benali', description: 'Nom du conducteur' })
  @Column({ length: 100 })
  driverName: string;

  @ApiProperty({ example: 'Tunis Centre', description: 'Lieu de départ' })
  @Column({ length: 150 })
  departureLocation: string;

  @ApiProperty({ example: 'Sousse Technopole', description: 'Lieu d’arrivée' })
  @Column({ length: 150 })
  destinationLocation: string;

  @ApiProperty({ example: 145.5, description: 'Distance parcourue en kilomètres' })
  @Column({ type: 'float' })
  distanceKm: number;

  @ApiProperty({ example: '2026-11-28T09:30:00.000Z', description: 'Date du trajet' })
  @Column({ type: 'timestamp' })
  tripDate: Date;

  @ApiProperty({
    example: 2.91,
    description: 'Émission de CO₂ calculée automatiquement selon les facteurs ADEME (kg CO₂ eq)',
  })
  @Column({ type: 'float' })
  carbonEmissionKg: number;

  @ApiProperty({ example: 'Visite client', description: 'Motif du déplacement' })
  @Column({ length: 200 })
  purpose: string;

  @CreateDateColumn()
  createdAt: Date;
}
