import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealthStatus() {
    return {
      status: 'UP',
      service: 'EcoTrack REST API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    };
  }
}
