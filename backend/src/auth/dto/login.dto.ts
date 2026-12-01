import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'manager@ecotrack.com',
    description: 'Email du compte (ex: manager@ecotrack.com ou driver@ecotrack.com)',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'Manager2026!',
    description: 'Mot de passe du compte (Manager2026! ou Driver2026!)',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
