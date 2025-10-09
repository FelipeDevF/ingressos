import { ApiProperty } from '@nestjs/swagger';
import { Gender, Nationality, PrivacyPolicyAcceptance, User } from '../entities/user.entity';

export class UserResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  nomeCompleto: string;

  @ApiProperty({ enum: Nationality })
  nacionalidade: Nationality;

  @ApiProperty()
  celular: string;

  @ApiProperty({ enum: Gender })
  genero: Gender;

  @ApiProperty()
  dataNascimento: string;

  @ApiProperty()
  cpf: string;

  @ApiProperty()
  rg: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  status: boolean;

  @ApiProperty()
  dataCadastro: Date;

  @ApiProperty()
  dataAtualizacao: Date;

  @ApiProperty({ enum: PrivacyPolicyAcceptance })
  politicaPrivacidade: PrivacyPolicyAcceptance;

  @ApiProperty()
  autorizoOfertas: boolean;

  static fromEntity(entity: User): UserResponseDto {
    const dto = new UserResponseDto();
    dto.id = entity.id;
    dto.nomeCompleto = entity.nomeCompleto;
    dto.nacionalidade = entity.nacionalidade;
    dto.celular = entity.celular;
    dto.genero = entity.genero;
    dto.dataNascimento = entity.dataNascimento;
    dto.cpf = entity.cpf;
    dto.rg = entity.rg;
    dto.email = entity.email;
    dto.status = entity.status;
    dto.dataCadastro = entity.dataCadastro;
    dto.dataAtualizacao = entity.dataAtualizacao;
    dto.politicaPrivacidade = entity.politicaPrivacidade;
    dto.autorizoOfertas = entity.autorizoOfertas;
    return dto;
  }
}
