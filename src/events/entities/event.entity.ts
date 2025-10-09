import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
  UpdateDateColumn,
} from 'typeorm';
import { ProductionCompany } from '../../producers/entities/production-company.entity';

@Entity({ name: 'events' })
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'nome', type: 'varchar', length: 255 })
  nome: string;

  @Column({ name: 'local', type: 'varchar', length: 255 })
  local: string;

  @Column({ name: 'endereco', type: 'varchar', length: 255 })
  endereco: string;

  @Column({ name: 'numero', type: 'varchar', length: 10, nullable: true })
  numero?: string | null;

  @Column({ name: 'bairro', type: 'varchar', length: 100, nullable: true })
  bairro?: string | null;

  @Column({ name: 'cep', type: 'varchar', length: 8, nullable: true })
  cep?: string | null;

  @Column({ name: 'cidade', type: 'varchar', length: 100 })
  cidade: string;

  @Column({ name: 'estado', type: 'char', length: 2 })
  estado: string;

  @Column({ name: 'data_evento', type: 'date' })
  dataEvento: string;

  @Column({ name: 'horario_abertura_portas', type: 'time' })
  horarioAberturaPortas: string;

  @Column({
    name: 'horario_inicio_evento',
    type: 'time',
    nullable: true,
  })
  horarioInicioEvento?: string | null;

  @Column({ name: 'status', type: 'boolean', default: true })
  status: boolean;

  @ManyToOne(() => ProductionCompany, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'production_company_id' })
  produtor: ProductionCompany;

  @RelationId((event: Event) => event.produtor)
  produtorId: string;

  @CreateDateColumn({ name: 'data_criacao' })
  dataCriacao: Date;

  @UpdateDateColumn({ name: 'data_alteracao' })
  dataAlteracao: Date;

  @DeleteDateColumn({ name: 'data_exclusao', nullable: true })
  dataExclusao?: Date | null;
}
