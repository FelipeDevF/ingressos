import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ProducerResponsible } from './producer-responsible.entity';

@Entity({ name: 'production_companies' })
export class ProductionCompany {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'nome', type: 'varchar', length: 255 })
  nome: string;

  @Column({ name: 'razao_social', type: 'varchar', length: 255 })
  razaoSocial: string;

  @Index('IDX_PRODUCTION_COMPANIES_CNPJ', { unique: true })
  @Column({ name: 'cnpj', type: 'varchar', length: 14 })
  cnpj: string;

  @Column({
    name: 'inscricao_estadual',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  inscricaoEstadual?: string | null;

  @Column({
    name: 'inscricao_municipal',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  inscricaoMunicipal?: string | null;

  @Column({ name: 'cep', type: 'varchar', length: 8 })
  cep: string;

  @Column({ name: 'endereco', type: 'varchar', length: 255 })
  endereco: string;

  @Column({ name: 'numero', type: 'varchar', length: 10 })
  numero: string;

  @Column({
    name: 'complemento',
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  complemento?: string | null;

  @Column({ name: 'bairro', type: 'varchar', length: 100 })
  bairro: string;

  @Column({ name: 'cidade', type: 'varchar', length: 100 })
  cidade: string;

  @Column({ name: 'estado', type: 'varchar', length: 2 })
  estado: string;

  @Column({ name: 'telefone', type: 'varchar', length: 20, nullable: true })
  telefone?: string | null;

  @Column({ name: 'celular', type: 'varchar', length: 20 })
  celular: string;

  @Column({ name: 'site', type: 'varchar', length: 255, nullable: true })
  site?: string | null;

  @Index('IDX_PRODUCTION_COMPANIES_EMAIL', { unique: true })
  @Column({ name: 'email', type: 'varchar', length: 150 })
  email: string;

  @CreateDateColumn({ name: 'data_cadastro' })
  dataCadastro: Date;

  @UpdateDateColumn({ name: 'data_atualizacao' })
  dataAtualizacao: Date;

  @OneToMany(() => ProducerResponsible, (responsible) => responsible.producer)
  responsaveis: ProducerResponsible[];
}
