import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { StatsService } from './stats.service';

@ApiTags('Stats')
@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('summary')
  @ApiOperation({
    summary: 'Obtenir le bilan carbone global et les indicateurs RSE de la flotte',
    description:
      'Calcule le total des kilomètres, les émissions réelles de CO₂, la répartition par motorisation et les économies réalisées par rapport à une flotte 100 % Diesel.',
  })
  @ApiResponse({
    status: 200,
    description: 'Bilan statistique retourné avec succès.',
    schema: {
      example: {
        totalVehicles: 4,
        availableVehicles: 3,
        totalTrips: 5,
        totalDistanceKm: 420.5,
        totalCarbonEmissionKg: 29.85,
        averageEmissionPerKm: 0.071,
        baselineDieselEmissionKg: 90.41,
        carbonSavedKg: 60.56,
        carbonSavingsPercent: 67.0,
        breakdownByFuelType: [
          {
            fuelType: 'ELECTRIC',
            vehicleCount: 2,
            tripCount: 3,
            distanceKm: 280,
            carbonEmissionKg: 5.6,
          },
        ],
      },
    },
  })
  getSummary() {
    return this.statsService.getSummary();
  }
}
