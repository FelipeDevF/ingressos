import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { ProducerResponsible } from './entities/producer-responsible.entity';
import { ProductionCompany } from './entities/production-company.entity';
import { CreateProducerResponsibleDto } from './dto/create-producer-responsible.dto';
import { UpdateProducerResponsibleDto } from './dto/update-producer-responsible.dto';
import { ProducerResponsibleResponseDto } from './dto/producer-responsible-response.dto';
import { PasswordService } from '../common/services/password.service';

@Injectable()
export class ProducerResponsiblesService {
  constructor(
    @InjectRepository(ProducerResponsible)
    private readonly responsiblesRepository: Repository<ProducerResponsible>,
    @InjectRepository(ProductionCompany)
    private readonly producersRepository: Repository<ProductionCompany>,
    private readonly passwordService: PasswordService,
  ) {}

  async create(
    createDto: CreateProducerResponsibleDto,
  ): Promise<ProducerResponsibleResponseDto> {
    const producer = await this.ensureProducerExists(createDto.producerId);
    const hashedPassword = await this.passwordService.hash(createDto.senha);

    const responsible = this.responsiblesRepository.create({
      nome: createDto.nome.trim(),
      rg: createDto.rg?.trim() ?? null,
      cpf: this.normalizeCpf(createDto.cpf),
      endereco: createDto.endereco.trim(),
      telefone: createDto.telefone?.trim() ?? null,
      celular: createDto.celular.trim(),
      email: this.normalizeEmail(createDto.email),
      perfil: createDto.perfil,
      senha: hashedPassword,
      cadastrarEvento: createDto.cadastrarEvento,
      status: createDto.status,
      producer,
    });

    try {
      const saved = await this.responsiblesRepository.save(responsible);
      return ProducerResponsibleResponseDto.fromEntity(saved, {
        includeProducer: false,
      });
    } catch (error) {
      this.handlePersistenceError(error);
    }
  }

  async findAll(params?: {
    producerId?: string;
    includeProducer?: boolean;
  }): Promise<ProducerResponsibleResponseDto[]> {
    const where: FindOptionsWhere<ProducerResponsible> = {};

    if (params?.producerId) {
      where.producer = { id: params.producerId } as ProductionCompany;
    }

    const responsibles = await this.responsiblesRepository.find({
      where,
      relations: params?.includeProducer ? ['producer'] : [],
      order: { nome: 'ASC' },
    });

    return responsibles.map((responsible) =>
      ProducerResponsibleResponseDto.fromEntity(responsible, {
        includeProducer: params?.includeProducer,
      }),
    );
  }

  async findOne(
    id: string,
    options?: { includeProducer?: boolean },
  ): Promise<ProducerResponsibleResponseDto> {
    const responsible = await this.responsiblesRepository.findOne({
      where: { id },
      relations: options?.includeProducer ? ['producer'] : [],
    });

    if (!responsible) {
      throw new NotFoundException('Responsavel nao encontrado');
    }

    return ProducerResponsibleResponseDto.fromEntity(responsible, {
      includeProducer: options?.includeProducer,
    });
  }

  async update(
    id: string,
    updateDto: UpdateProducerResponsibleDto,
  ): Promise<ProducerResponsibleResponseDto> {
    const responsible = await this.responsiblesRepository.findOne({
      where: { id },
      relations: ['producer'],
    });

    if (!responsible) {
      throw new NotFoundException('Responsavel nao encontrado');
    }

    if (updateDto.producerId) {
      responsible.producer = await this.ensureProducerExists(
        updateDto.producerId,
      );
    }

    if (updateDto.nome !== undefined) {
      responsible.nome = updateDto.nome.trim();
    }

    if (updateDto.rg !== undefined) {
      responsible.rg = updateDto.rg?.trim() ?? null;
    }

    if (updateDto.cpf !== undefined) {
      responsible.cpf = this.normalizeCpf(updateDto.cpf);
    }

    if (updateDto.endereco !== undefined) {
      responsible.endereco = updateDto.endereco.trim();
    }

    if (updateDto.telefone !== undefined) {
      responsible.telefone = updateDto.telefone?.trim() ?? null;
    }

    if (updateDto.celular !== undefined) {
      responsible.celular = updateDto.celular.trim();
    }

    if (updateDto.email !== undefined) {
      responsible.email = this.normalizeEmail(updateDto.email);
    }

    if (updateDto.perfil !== undefined) {
      responsible.perfil = updateDto.perfil;
    }

    if (updateDto.senha) {
      responsible.senha = await this.passwordService.hash(updateDto.senha);
    }

    if (updateDto.cadastrarEvento !== undefined) {
      responsible.cadastrarEvento = updateDto.cadastrarEvento;
    }

    if (updateDto.status !== undefined) {
      responsible.status = updateDto.status;
    }

    try {
      const updated = await this.responsiblesRepository.save(responsible);
      return ProducerResponsibleResponseDto.fromEntity(updated);
    } catch (error) {
      this.handlePersistenceError(error);
    }
  }

  async remove(id: string): Promise<void> {
    const responsible = await this.responsiblesRepository.findOne({
      where: { id },
    });

    if (!responsible) {
      throw new NotFoundException('Responsavel nao encontrado');
    }

    await this.responsiblesRepository.remove(responsible);
  }

  private async ensureProducerExists(id: string): Promise<ProductionCompany> {
    const producer = await this.producersRepository.findOne({ where: { id } });
    if (!producer) {
      throw new NotFoundException('Produtora nao encontrada');
    }
    return producer;
  }

  private normalizeCpf(cpf: string): string {
    return cpf.replace(/\D/g, '');
  }

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  private handlePersistenceError(error: unknown): never {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: string }).code === '23505'
    ) {
      throw new ConflictException('CPF ou email ja cadastrado');
    }

    throw error;
  }
}
