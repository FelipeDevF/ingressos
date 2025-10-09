import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ProducerProfile } from '../entities/producer-responsible.entity';

export class CreateProducerResponsibleDto {
  @ApiProperty({ example: 'Joao Souza' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nome: string;

  @ApiProperty({ example: '123456789', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  rg?: string;

  @ApiProperty({ example: '12345678901' })
  @Matches(/^[0-9]{11}$/)
  cpf: string;

  @ApiProperty({ example: 'Rua das Flores, 123' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  endereco: string;

  @ApiProperty({ example: '1130304040', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefone?: string;

  @ApiProperty({ example: '11988887777' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  celular: string;

  @ApiProperty({ example: 'responsavel@agencia.xyz' })
  @IsEmail()
  @MaxLength(150)
  email: string;

  @ApiProperty({ enum: ProducerProfile, example: ProducerProfile.MASTER })
  @IsEnum(ProducerProfile)
  perfil: ProducerProfile;

  @ApiProperty({ example: 'SenhaF0rte!' })
  @IsString()
  @MinLength(8)
  @MaxLength(255)
  senha: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  cadastrarEvento: boolean;

  @ApiProperty({ example: true })
  @IsBoolean()
  status: boolean;

  @ApiProperty({ example: '4a4d3d0b-8f77-4eea-b274-146ab58a0b9e' })
  @IsUUID('4')
  producerId: string;
}
