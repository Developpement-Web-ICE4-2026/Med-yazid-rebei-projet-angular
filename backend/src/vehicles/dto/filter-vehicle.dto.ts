import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { FuelType, VehicleStatus } from '../../common/constants/carbon-factors.constant';

export class FilterVehicleDto {
  @ApiPropertyOptional({
    enum: FuelType,
    description: 'Filtrer les véhicules par type de motorisation',
  })
  @IsOptional()
  @IsEnum(FuelType)
  fuelType?: FuelType;

  @ApiPropertyOptional({
    enum: VehicleStatus,
    description: 'Filtrer les véhicules par statut',
  })
  @IsOptional()
  @IsEnum(VehicleStatus)
  status?: VehicleStatus;
}
