import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Gender, Nationality, PrivacyPolicyAcceptance } from '../entities/user.entity';

export class CreateUserDto {
  @ApiProperty({ example: 'Maria Silva' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nomeCompleto: string;

  @ApiProperty({ enum: Nationality, example: Nationality.BRASILEIRO })
  @IsEnum(Nationality)
  nacionalidade: Nationality;

  @ApiProperty({ example: '+55 11 99999-9999' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  celular: string;

  @ApiProperty({ enum: Gender, example: Gender.FEMININO })
  @IsEnum(Gender)
  genero: Gender;

  @ApiProperty({ example: '1990-01-01' })
  @IsDateString()
  dataNascimento: string;

  @ApiProperty({ example: '12345678901' })
  @Matches(/^[0-9]{11}$/)
  cpf: string;

  @ApiProperty({ example: '123456789' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  rg: string;

  @ApiProperty({ example: 'maria@example.com' })
  @IsEmail()
  @MaxLength(150)
  email: string;

  @ApiProperty({ example: 'SenhaF0rte!' })
  @IsString()
  @MinLength(8)
  @MaxLength(255)
  senha: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  status: boolean;

  @ApiProperty({ enum: PrivacyPolicyAcceptance, example: PrivacyPolicyAcceptance.ACEITA })
  @IsEnum(PrivacyPolicyAcceptance)
  politicaPrivacidade: PrivacyPolicyAcceptance;

  @ApiProperty({ example: true })
  @IsBoolean()
  @IsOptional()
  autorizoOfertas?: boolean;
}
