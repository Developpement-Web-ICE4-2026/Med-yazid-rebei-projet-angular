import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Health')
@Controller('health')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({
    summary: 'Vérifier l’état de santé de l’API EcoTrack',
    description: 'Retourne le statut opérationnel du serveur backend NestJS et l’horodatage actuel.',
  })
  @ApiResponse({
    status: 200,
    description: 'L’API EcoTrack est opérationnelle.',
    schema: {
      example: {
        status: 'UP',
        service: 'EcoTrack REST API',
        version: '1.0.0',
        timestamp: '2026-11-30T17:00:00.000Z',
      },
    },
  })
  getHealth() {
    return this.appService.getHealthStatus();
  }
}
