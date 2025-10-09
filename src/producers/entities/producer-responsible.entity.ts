import { Exclude } from 'class-transformer';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
  UpdateDateColumn,
} from 'typeorm';
import { ProductionCompany } from './production-company.entity';

export enum ProducerProfile {
  MASTER = 'Master',
  GERENTE = 'Gerente',
  CONSULTOR = 'Consultor',
}

@Entity({ name: 'producer_responsibles' })
export class ProducerResponsible {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'nome', type: 'varchar', length: 255 })
  nome: string;

  @Column({ name: 'rg', type: 'varchar', length: 20, nullable: true })
  rg?: string | null;

  @Index('IDX_PRODUCER_RESPONSIBLES_CPF', { unique: true })
  @Column({ name: 'cpf', type: 'varchar', length: 11 })
  cpf: string;

  @Column({ name: 'endereco', type: 'varchar', length: 255 })
  endereco: string;

  @Column({ name: 'telefone', type: 'varchar', length: 20, nullable: true })
  telefone?: string | null;

  @Column({ name: 'celular', type: 'varchar', length: 20 })
  celular: string;

  @Index('IDX_PRODUCER_RESPONSIBLES_EMAIL', { unique: true })
  @Column({ name: 'email', type: 'varchar', length: 150 })
  email: string;

  @Column({
    name: 'perfil',
    type: 'enum',
    enum: ProducerProfile,
  })
  perfil: ProducerProfile;

  @Exclude()
  @Column({ name: 'senha', type: 'varchar', length: 255 })
  senha: string;

  @Column({
    name: 'cadastrar_evento',
    type: 'boolean',
    default: false,
  })
  cadastrarEvento: boolean;

  @Column({ name: 'status', type: 'boolean', default: true })
  status: boolean;

  @ManyToOne(() => ProductionCompany, (company) => company.responsaveis, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'production_company_id' })
  producer: ProductionCompany;

  @RelationId((responsible: ProducerResponsible) => responsible.producer)
  producerId: string;

  @CreateDateColumn({ name: 'data_cadastro' })
  dataCadastro: Date;

  @UpdateDateColumn({ name: 'data_atualizacao' })
  dataAtualizacao: Date;
}
