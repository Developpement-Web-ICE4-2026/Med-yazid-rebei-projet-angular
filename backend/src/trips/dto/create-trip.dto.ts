import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Max,
  MaxLength,
} from 'class-validator';

const trimString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateTripDto {
  @ApiProperty({ example: 1, description: 'ID du véhicule utilisé pour le trajet' })
  @IsInt()
  @IsPositive()
  vehicleId: number;

  @ApiProperty({ example: 'Karim Benali', description: 'Nom du conducteur' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  driverName: string;

  @ApiProperty({ example: 'Tunis Centre', description: 'Ville ou adresse de départ' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  departureLocation: string;

  @ApiProperty({ example: 'Sousse Technopole', description: 'Ville ou adresse d’arrivée' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  destinationLocation: string;

  @ApiProperty({ example: 145.5, minimum: 0.1, maximum: 20000, description: 'Distance en km' })
  @IsNumber()
  @IsPositive()
  @Max(20000)
  distanceKm: number;

  @ApiProperty({
    example: '2026-11-28T09:30:00.000Z',
    description: 'Date ISO du trajet (ne doit pas être dans le futur)',
  })
  @IsDateString()
  tripDate: string;

  @ApiProperty({ example: 'Livraison matériel', description: 'Motif professionnel du trajet' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  purpose: string;
}
