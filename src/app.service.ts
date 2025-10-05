import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HealthResponseDto } from './app/dto/health-response.dto';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getHealthStatus(): HealthResponseDto {
    const service = this.configService.get<string>('app.name', 'Ingressos API');

    return {
      status: 'ok',
      service,
      timestamp: new Date().toISOString(),
    };
  }
}
