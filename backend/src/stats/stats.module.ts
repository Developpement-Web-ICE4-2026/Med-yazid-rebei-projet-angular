import { Module } from '@nestjs/common';
import { TripsModule } from '../trips/trips.module';
import { VehiclesModule } from '../vehicles/vehicles.module';
import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';

@Module({
  imports: [VehiclesModule, TripsModule],
  controllers: [StatsController],
  providers: [StatsService],
})
export class StatsModule {}
