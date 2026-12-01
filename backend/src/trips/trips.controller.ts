import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../common/constants/carbon-factors.constant';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { Trip } from './entities/trip.entity';
import { TripsService } from './trips.service';

@ApiTags('Trips')
@Controller('trips')
export class TripsController {
  constructor(private readonly tripsService: TripsService) {}

  @Get()
  @ApiOperation({
    summary: 'Lister tous les trajets enregistrés',
    description: 'Retourne les trajets triés du plus récent au plus ancien avec leur véhicule associé.',
  })
  @ApiResponse({ status: 200, description: 'Liste des trajets retournée.', type: [Trip] })
  findAll() {
    return this.tripsService.findAll();
  }

  @Get('vehicle/:vehicleId')
  @ApiOperation({
    summary: 'Récupérer l’historique des trajets d’un véhicule',
  })
  @ApiParam({ name: 'vehicleId', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Historique du véhicule retourné.', type: [Trip] })
  @ApiResponse({ status: 404, description: 'Véhicule introuvable.' })
  findByVehicle(@Param('vehicleId', ParseIntPipe) vehicleId: number) {
    return this.tripsService.findByVehicle(vehicleId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer les détails d’un trajet par son ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Trajet trouvé.', type: Trip })
  @ApiResponse({ status: 404, description: 'Trajet introuvable.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tripsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.MANAGER, UserRole.DRIVER)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Enregistrer un nouveau trajet avec calcul automatique de CO₂',
    description:
      'Accessible aux rôles MANAGER et DRIVER. Calcule automatiquement carbonEmissionKg selon la motorisation du véhicule et les facteurs ADEME.',
  })
  @ApiResponse({ status: 201, description: 'Trajet enregistré avec succès.', type: Trip })
  @ApiResponse({ status: 400, description: 'Données invalides ou date future.' })
  @ApiResponse({ status: 401, description: 'Authentification requise.' })
  @ApiResponse({ status: 404, description: 'Véhicule associé introuvable.' })
  create(@Body() dto: CreateTripDto) {
    return this.tripsService.create(dto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.MANAGER, UserRole.DRIVER)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Mettre à jour un trajet et recalculer son empreinte carbone',
    description: 'Accessible aux rôles MANAGER et DRIVER.',
  })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Trajet mis à jour.', type: Trip })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 401, description: 'Authentification requise.' })
  @ApiResponse({ status: 404, description: 'Trajet ou véhicule introuvable.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTripDto,
  ) {
    return this.tripsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.MANAGER)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Supprimer un trajet',
    description: 'Réservé au rôle MANAGER.',
  })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Trajet supprimé avec succès.' })
  @ApiResponse({ status: 401, description: 'Authentification requise.' })
  @ApiResponse({ status: 403, description: 'Rôle MANAGER requis.' })
  @ApiResponse({ status: 404, description: 'Trajet introuvable.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tripsService.remove(id);
  }
}
