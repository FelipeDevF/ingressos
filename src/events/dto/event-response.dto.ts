import { ApiProperty } from '@nestjs/swagger';
import { Event } from '../entities/event.entity';

export class EventResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  nome: string;

  @ApiProperty()
  local: string;

  @ApiProperty()
  endereco: string;

  @ApiProperty({ nullable: true })
  numero?: string | null;

  @ApiProperty({ nullable: true })
  bairro?: string | null;

  @ApiProperty({ nullable: true })
  cep?: string | null;

  @ApiProperty()
  cidade: string;

  @ApiProperty()
  estado: string;

  @ApiProperty()
  dataEvento: string;

  @ApiProperty()
  horarioAberturaPortas: string;

  @ApiProperty({ nullable: true })
  horarioInicioEvento?: string | null;

  @ApiProperty()
  status: boolean;

  @ApiProperty()
  produtorId: string;

  @ApiProperty()
  dataCriacao: Date;

  @ApiProperty()
  dataAlteracao: Date;

  @ApiProperty({ nullable: true })
  dataExclusao?: Date | null;

  static fromEntity(entity: Event): EventResponseDto {
    const dto = new EventResponseDto();
    dto.id = entity.id;
    dto.nome = entity.nome;
    dto.local = entity.local;
    dto.endereco = entity.endereco;
    dto.numero = entity.numero ?? null;
    dto.bairro = entity.bairro ?? null;
    dto.cep = entity.cep ?? null;
    dto.cidade = entity.cidade;
    dto.estado = entity.estado;
    dto.dataEvento = entity.dataEvento;
    dto.horarioAberturaPortas = entity.horarioAberturaPortas;
    dto.horarioInicioEvento = entity.horarioInicioEvento ?? null;
    dto.status = entity.status;
    dto.produtorId = entity.produtorId ?? entity.produtor?.id ?? '';
    dto.dataCriacao = entity.dataCriacao;
    dto.dataAlteracao = entity.dataAlteracao;
    dto.dataExclusao = entity.dataExclusao ?? null;
    return dto;
  }
}
