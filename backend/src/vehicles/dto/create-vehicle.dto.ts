import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { FuelType, VehicleStatus } from '../../common/constants/carbon-factors.constant';

const trimString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateVehicleDto {
  @ApiProperty({
    example: 'AB-123-CD',
    description: 'Numéro d’immatriculation unique du véhicule',
  })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  registrationNumber: string;

  @ApiProperty({ example: 'Tesla', description: 'Marque du véhicule' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  brand: string;

  @ApiProperty({ example: 'Model 3', description: 'Modèle du véhicule' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  model: string;

  @ApiProperty({
    enum: FuelType,
    example: FuelType.ELECTRIC,
    description: 'Type de motorisation utilisé pour le calcul ADEME',
  })
  @IsEnum(FuelType)
  fuelType: FuelType;

  @ApiProperty({
    example: 2023,
    minimum: 1990,
    maximum: 2030,
    description: 'Année de fabrication du véhicule',
  })
  @IsInt()
  @Min(1990)
  @Max(2030)
  manufacturingYear: number;

  @ApiPropertyOptional({
    enum: VehicleStatus,
    default: VehicleStatus.AVAILABLE,
    description: 'Statut initial du véhicule dans la flotte',
  })
  @IsOptional()
  @IsEnum(VehicleStatus)
  status?: VehicleStatus;
}
