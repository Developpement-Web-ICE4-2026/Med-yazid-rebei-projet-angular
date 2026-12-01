import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '../../common/constants/carbon-factors.constant';

@Entity('users')
export class User {
  @ApiProperty({ example: 1, description: 'Identifiant unique de l’utilisateur' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'manager@ecotrack.com', description: 'Adresse email professionnelle' })
  @Column({ unique: true, length: 120 })
  email: string;

  @ApiProperty({ example: 'Yazid Rebei', description: 'Nom complet' })
  @Column({ length: 100 })
  name: string;

  @Column({ select: false })
  passwordHash: string;

  @ApiProperty({ enum: UserRole, example: UserRole.MANAGER, description: 'Rôle de l’utilisateur' })
  @Column({ type: 'enum', enum: UserRole, default: UserRole.DRIVER })
  role: UserRole;

  @CreateDateColumn()
  createdAt: Date;
}
