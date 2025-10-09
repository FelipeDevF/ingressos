import { Exclude } from 'class-transformer';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum Nationality {
  BRASILEIRO = 'Brasileiro',
  ESTRANGEIRO = 'Estrangeiro',
}

export enum Gender {
  MASCULINO = 'Masculino',
  FEMININO = 'Feminino',
  NAO_OPINAR = 'Não opinar',
}

export enum PrivacyPolicyAcceptance {
  ACEITA = 'Aceita',
  NAO_ACEITA = 'Não',
}

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'nome_completo', type: 'varchar', length: 255 })
  nomeCompleto: string;

  @Column({
    type: 'enum',
    enum: Nationality,
    default: Nationality.BRASILEIRO,
  })
  nacionalidade: Nationality;

  @Column({ type: 'varchar', length: 20 })
  celular: string;

  @Column({ type: 'enum', enum: Gender })
  genero: Gender;

  @Column({ name: 'data_nascimento', type: 'date' })
  dataNascimento: string;

  @Index('IDX_USERS_CPF', { unique: true })
  @Column({ type: 'varchar', length: 14 })
  cpf: string;

  @Column({ type: 'varchar', length: 20 })
  rg: string;

  @Index('IDX_USERS_EMAIL', { unique: true })
  @Column({ type: 'varchar', length: 150 })
  email: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255 })
  senha: string;

  @Column({ type: 'boolean', default: true })
  status: boolean;

  @CreateDateColumn({ name: 'data_cadastro' })
  dataCadastro: Date;

  @UpdateDateColumn({ name: 'data_atualizacao' })
  dataAtualizacao: Date;

  @Column({
    name: 'politica_privacidade',
    type: 'enum',
    enum: PrivacyPolicyAcceptance,
  })
  politicaPrivacidade: PrivacyPolicyAcceptance;

  @Column({
    name: 'autorizo_ofertas',
    type: 'boolean',
    default: false,
  })
  autorizoOfertas: boolean;
}
