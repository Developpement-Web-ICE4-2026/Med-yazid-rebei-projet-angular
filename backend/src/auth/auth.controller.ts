import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { AuthenticatedRequest, JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Authentifier un utilisateur et obtenir un token JWT',
    description:
      'Comptes de démonstration disponibles : manager@ecotrack.com / Manager2026! (rôle MANAGER) et driver@ecotrack.com / Driver2026! (rôle DRIVER).',
  })
  @ApiResponse({
    status: 200,
    description: 'Connexion réussie, jeton JWT Bearer retourné.',
  })
  @ApiResponse({ status: 400, description: 'Données de connexion invalides.' })
  @ApiResponse({ status: 401, description: 'Email ou mot de passe incorrect.' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Récupérer le profil de l’utilisateur connecté',
  })
  @ApiResponse({ status: 200, description: 'Profil utilisateur retourné.' })
  @ApiResponse({ status: 401, description: 'Token manquant ou invalide.' })
  getProfile(@Req() request: AuthenticatedRequest) {
    if (!request.user) {
      throw new UnauthorizedException('Utilisateur non authentifié.');
    }

    return this.authService.getProfile(request.user.sub);
  }
}
