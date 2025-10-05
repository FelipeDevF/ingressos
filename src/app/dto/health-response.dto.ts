import { ApiProperty } from '@nestjs/swagger';

export class HealthResponseDto {
  @ApiProperty({ example: 'ok' })
  status: string;

  @ApiProperty({ example: 'Ingressos API' })
  service: string;

  @ApiProperty({ example: '2024-01-01T12:00:00.000Z' })
  timestamp: string;
}
