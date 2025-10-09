import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateProductionCompanyDto {
  @ApiProperty({ example: 'Agencia XYZ' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nome: string;

  @ApiProperty({ example: 'Agencia XYZ Ltda' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  razaoSocial: string;

  @ApiProperty({ example: '12345678000199' })
  @Matches(/^[0-9]{14}$/)
  cnpj: string;

  @ApiProperty({ example: '123456789', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  inscricaoEstadual?: string;

  @ApiProperty({ example: '987654321', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  inscricaoMunicipal?: string;

  @ApiProperty({ example: '01002030' })
  @Matches(/^[0-9]{8}$/)
  cep: string;

  @ApiProperty({ example: 'Av. Paulista' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  endereco: string;

  @ApiProperty({ example: '1000' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(10)
  numero: string;

  @ApiProperty({ example: 'Conjunto 101', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  complemento?: string;

  @ApiProperty({ example: 'Bela Vista' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  bairro: string;

  @ApiProperty({ example: 'Sao Paulo' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  cidade: string;

  @ApiProperty({ example: 'SP' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(2)
  estado: string;

  @ApiProperty({ example: '1130304040', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefone?: string;

  @ApiProperty({ example: '11999998888' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  celular: string;

  @ApiProperty({ example: 'https://agencia.xyz', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  site?: string;

  @ApiProperty({ example: 'contato@agencia.xyz' })
  @IsEmail()
  @MaxLength(150)
  email: string;
}
