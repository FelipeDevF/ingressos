import { ApiProperty } from '@nestjs/swagger';
import { ProductionCompany } from '../entities/production-company.entity';

export class ProductionCompanyResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  nome: string;

  @ApiProperty()
  razaoSocial: string;

  @ApiProperty()
  cnpj: string;

  @ApiProperty({ required: false, nullable: true })
  inscricaoEstadual?: string | null;

  @ApiProperty({ required: false, nullable: true })
  inscricaoMunicipal?: string | null;

  @ApiProperty()
  cep: string;

  @ApiProperty()
  endereco: string;

  @ApiProperty()
  numero: string;

  @ApiProperty({ required: false, nullable: true })
  complemento?: string | null;

  @ApiProperty()
  bairro: string;

  @ApiProperty()
  cidade: string;

  @ApiProperty()
  estado: string;

  @ApiProperty({ required: false, nullable: true })
  telefone?: string | null;

  @ApiProperty()
  celular: string;

  @ApiProperty({ required: false, nullable: true })
  site?: string | null;

  @ApiProperty()
  email: string;

  @ApiProperty()
  dataCadastro: Date;

  @ApiProperty()
  dataAtualizacao: Date;

  static fromEntity(entity: ProductionCompany): ProductionCompanyResponseDto {
    const dto = new ProductionCompanyResponseDto();
    dto.id = entity.id;
    dto.nome = entity.nome;
    dto.razaoSocial = entity.razaoSocial;
    dto.cnpj = entity.cnpj;
    dto.inscricaoEstadual = entity.inscricaoEstadual ?? null;
    dto.inscricaoMunicipal = entity.inscricaoMunicipal ?? null;
    dto.cep = entity.cep;
    dto.endereco = entity.endereco;
    dto.numero = entity.numero;
    dto.complemento = entity.complemento ?? null;
    dto.bairro = entity.bairro;
    dto.cidade = entity.cidade;
    dto.estado = entity.estado;
    dto.telefone = entity.telefone ?? null;
    dto.celular = entity.celular;
    dto.site = entity.site ?? null;
    dto.email = entity.email;
    dto.dataCadastro = entity.dataCadastro;
    dto.dataAtualizacao = entity.dataAtualizacao;
    return dto;
  }
}
