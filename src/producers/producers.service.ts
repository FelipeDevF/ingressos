import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductionCompany } from './entities/production-company.entity';
import { CreateProductionCompanyDto } from './dto/create-production-company.dto';
import { UpdateProductionCompanyDto } from './dto/update-production-company.dto';
import { ProductionCompanyResponseDto } from './dto/production-company-response.dto';

@Injectable()
export class ProducersService {
  constructor(
    @InjectRepository(ProductionCompany)
    private readonly producersRepository: Repository<ProductionCompany>,
  ) {}

  async create(
    createDto: CreateProductionCompanyDto,
  ): Promise<ProductionCompanyResponseDto> {
    const producer = this.producersRepository.create({
      nome: createDto.nome.trim(),
      razaoSocial: createDto.razaoSocial.trim(),
      cnpj: this.normalizeCnpj(createDto.cnpj),
      inscricaoEstadual: createDto.inscricaoEstadual?.trim() ?? null,
      inscricaoMunicipal: createDto.inscricaoMunicipal?.trim() ?? null,
      cep: createDto.cep.trim(),
      endereco: createDto.endereco.trim(),
      numero: createDto.numero.trim(),
      complemento: createDto.complemento?.trim() ?? null,
      bairro: createDto.bairro.trim(),
      cidade: createDto.cidade.trim(),
      estado: createDto.estado.trim().toUpperCase(),
      telefone: createDto.telefone?.trim() ?? null,
      celular: createDto.celular.trim(),
      site: createDto.site?.trim() ?? null,
      email: createDto.email.trim().toLowerCase(),
    });

    try {
      const saved = await this.producersRepository.save(producer);
      return ProductionCompanyResponseDto.fromEntity(saved);
    } catch (error) {
      this.handlePersistenceError(error);
    }
  }

  async findAll(): Promise<ProductionCompanyResponseDto[]> {
    const producers = await this.producersRepository.find();
    return producers.map((producer) =>
      ProductionCompanyResponseDto.fromEntity(producer),
    );
  }

  async findOne(id: string): Promise<ProductionCompanyResponseDto> {
    const producer = await this.producersRepository.findOne({ where: { id } });
    if (!producer) {
      throw new NotFoundException('Produtora nao encontrada');
    }

    return ProductionCompanyResponseDto.fromEntity(producer);
  }

  async update(
    id: string,
    updateDto: UpdateProductionCompanyDto,
  ): Promise<ProductionCompanyResponseDto> {
    const producer = await this.producersRepository.findOne({ where: { id } });

    if (!producer) {
      throw new NotFoundException('Produtora nao encontrada');
    }

    if (updateDto.nome !== undefined) {
      producer.nome = updateDto.nome.trim();
    }

    if (updateDto.razaoSocial !== undefined) {
      producer.razaoSocial = updateDto.razaoSocial.trim();
    }

    if (updateDto.cnpj !== undefined) {
      producer.cnpj = this.normalizeCnpj(updateDto.cnpj);
    }

    if (updateDto.inscricaoEstadual !== undefined) {
      producer.inscricaoEstadual = updateDto.inscricaoEstadual?.trim() ?? null;
    }

    if (updateDto.inscricaoMunicipal !== undefined) {
      producer.inscricaoMunicipal = updateDto.inscricaoMunicipal?.trim() ?? null;
    }

    if (updateDto.cep !== undefined) {
      producer.cep = updateDto.cep.trim();
    }

    if (updateDto.endereco !== undefined) {
      producer.endereco = updateDto.endereco.trim();
    }

    if (updateDto.numero !== undefined) {
      producer.numero = updateDto.numero.trim();
    }

    if (updateDto.complemento !== undefined) {
      producer.complemento = updateDto.complemento?.trim() ?? null;
    }

    if (updateDto.bairro !== undefined) {
      producer.bairro = updateDto.bairro.trim();
    }

    if (updateDto.cidade !== undefined) {
      producer.cidade = updateDto.cidade.trim();
    }

    if (updateDto.estado !== undefined) {
      producer.estado = updateDto.estado.trim().toUpperCase();
    }

    if (updateDto.telefone !== undefined) {
      producer.telefone = updateDto.telefone?.trim() ?? null;
    }

    if (updateDto.celular !== undefined) {
      producer.celular = updateDto.celular.trim();
    }

    if (updateDto.site !== undefined) {
      producer.site = updateDto.site?.trim() ?? null;
    }

    if (updateDto.email !== undefined) {
      producer.email = updateDto.email.trim().toLowerCase();
    }

    try {
      const updated = await this.producersRepository.save(producer);
      return ProductionCompanyResponseDto.fromEntity(updated);
    } catch (error) {
      this.handlePersistenceError(error);
    }
  }

  async remove(id: string): Promise<void> {
    const producer = await this.producersRepository.findOne({ where: { id } });
    if (!producer) {
      throw new NotFoundException('Produtora nao encontrada');
    }

    await this.producersRepository.remove(producer);
  }

  private normalizeCnpj(cnpj: string): string {
    return cnpj.replace(/\D/g, '');
  }

  private handlePersistenceError(error: unknown): never {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: string }).code === '23505'
    ) {
      throw new ConflictException('CNPJ ou email ja cadastrado');
    }

    throw error;
  }
}
