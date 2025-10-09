import { ApiProperty } from '@nestjs/swagger';
import { ProductionCompanyResponseDto } from './production-company-response.dto';
import { ProducerProfile, ProducerResponsible } from '../entities/producer-responsible.entity';

export class ProducerResponsibleResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  nome: string;

  @ApiProperty({ required: false, nullable: true })
  rg?: string | null;

  @ApiProperty()
  cpf: string;

  @ApiProperty()
  endereco: string;

  @ApiProperty({ required: false, nullable: true })
  telefone?: string | null;

  @ApiProperty()
  celular: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ enum: ProducerProfile })
  perfil: ProducerProfile;

  @ApiProperty()
  cadastrarEvento: boolean;

  @ApiProperty()
  status: boolean;

  @ApiProperty()
  producerId: string;

  @ApiProperty({
    required: false,
    type: () => ProductionCompanyResponseDto,
    nullable: true,
  })
  producer?: ProductionCompanyResponseDto | null;

  @ApiProperty()
  dataCadastro: Date;

  @ApiProperty()
  dataAtualizacao: Date;

  static fromEntity(
    entity: ProducerResponsible,
    options?: { includeProducer?: boolean },
  ): ProducerResponsibleResponseDto {
    const dto = new ProducerResponsibleResponseDto();
    dto.id = entity.id;
    dto.nome = entity.nome;
    dto.rg = entity.rg ?? null;
    dto.cpf = entity.cpf;
    dto.endereco = entity.endereco;
    dto.telefone = entity.telefone ?? null;
    dto.celular = entity.celular;
    dto.email = entity.email;
    dto.perfil = entity.perfil;
    dto.cadastrarEvento = entity.cadastrarEvento;
    dto.status = entity.status;
    dto.producerId = entity.producerId;
    dto.producer = options?.includeProducer && entity.producer
      ? ProductionCompanyResponseDto.fromEntity(entity.producer)
      : null;
    dto.dataCadastro = entity.dataCadastro;
    dto.dataAtualizacao = entity.dataAtualizacao;
    return dto;
  }
}
