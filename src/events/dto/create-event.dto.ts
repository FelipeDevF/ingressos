import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateEventDto {
  @ApiProperty({ example: 'Festival de Musica 2025' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nome: string;

  @ApiProperty({ example: 'Estadio Municipal' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  local: string;

  @ApiProperty({ example: 'Av. das Nacoes Unidas' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  endereco: string;

  @ApiProperty({ example: '1500', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  numero?: string;

  @ApiProperty({ example: 'Centro', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  bairro?: string;

  @ApiProperty({ example: '04543011', required: false })
  @IsOptional()
  @Matches(/^[0-9]{8}$/)
  cep?: string;

  @ApiProperty({ example: 'Sao Paulo' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  cidade: string;

  @ApiProperty({ example: 'SP' })
  @IsString()
  @Matches(/^[A-Za-z]{2}$/)
  estado: string;

  @ApiProperty({ example: '2025-07-20' })
  @IsDateString()
  dataEvento: string;

  @ApiProperty({ example: '17:00' })
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  horarioAberturaPortas: string;

  @ApiProperty({ example: '19:30', required: false })
  @IsOptional()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  horarioInicioEvento?: string;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  status?: boolean;

  @ApiProperty({
    example: '4f8de62a-fde8-4b53-8617-20ad5d902c04',
    description: 'Identificador da produtora responsavel',
  })
  @IsUUID()
  produtorId: string;
}
