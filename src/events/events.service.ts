import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductionCompany } from '../producers/entities/production-company.entity';
import { EventResponseDto } from './dto/event-response.dto';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { Event } from './entities/event.entity';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventsRepository: Repository<Event>,
    @InjectRepository(ProductionCompany)
    private readonly productionCompaniesRepository: Repository<ProductionCompany>,
  ) {}

  async create(createEventDto: CreateEventDto): Promise<EventResponseDto> {
    const producer = await this.findProducerOrFail(createEventDto.produtorId);

    const event = this.eventsRepository.create({
      nome: this.normalize(createEventDto.nome),
      local: this.normalize(createEventDto.local),
      endereco: this.normalize(createEventDto.endereco),
      numero: this.normalizeOptional(createEventDto.numero),
      bairro: this.normalizeOptional(createEventDto.bairro),
      cep: createEventDto.cep?.trim() ?? null,
      cidade: this.normalize(createEventDto.cidade),
      estado: this.normalizeState(createEventDto.estado),
      dataEvento: createEventDto.dataEvento,
      horarioAberturaPortas: this.normalizeTime(
        createEventDto.horarioAberturaPortas,
      ),
      horarioInicioEvento: this.normalizeOptionalTime(
        createEventDto.horarioInicioEvento,
      ),
      status: createEventDto.status ?? true,
      produtor: producer,
    });

    const created = await this.eventsRepository.save(event);

    return EventResponseDto.fromEntity(created);
  }

  async findAll(): Promise<EventResponseDto[]> {
    const events = await this.eventsRepository.find({
      relations: { produtor: true },
      order: {
        dataEvento: 'ASC',
        horarioAberturaPortas: 'ASC',
        nome: 'ASC',
      },
    });

    return events.map((event) => EventResponseDto.fromEntity(event));
  }

  async findOne(id: string): Promise<EventResponseDto> {
    const event = await this.eventsRepository.findOne({
      where: { id },
      relations: { produtor: true },
    });

    if (!event) {
      throw new NotFoundException('Evento nao encontrado');
    }

    return EventResponseDto.fromEntity(event);
  }

  async update(
    id: string,
    updateEventDto: UpdateEventDto,
  ): Promise<EventResponseDto> {
    const producer =
      updateEventDto.produtorId !== undefined
        ? await this.findProducerOrFail(updateEventDto.produtorId)
        : undefined;

    const partialEvent: Partial<Event> = {
      id,
      ...(updateEventDto.nome !== undefined
        ? { nome: this.normalize(updateEventDto.nome) }
        : {}),
      ...(updateEventDto.local !== undefined
        ? { local: this.normalize(updateEventDto.local) }
        : {}),
      ...(updateEventDto.endereco !== undefined
        ? { endereco: this.normalize(updateEventDto.endereco) }
        : {}),
      ...(updateEventDto.numero !== undefined
        ? { numero: this.normalizeOptional(updateEventDto.numero) }
        : {}),
      ...(updateEventDto.bairro !== undefined
        ? { bairro: this.normalizeOptional(updateEventDto.bairro) }
        : {}),
      ...(updateEventDto.cep !== undefined
        ? { cep: updateEventDto.cep?.trim() ?? null }
        : {}),
      ...(updateEventDto.cidade !== undefined
        ? { cidade: this.normalize(updateEventDto.cidade) }
        : {}),
      ...(updateEventDto.estado !== undefined
        ? { estado: this.normalizeState(updateEventDto.estado) }
        : {}),
      ...(updateEventDto.dataEvento !== undefined
        ? { dataEvento: updateEventDto.dataEvento }
        : {}),
      ...(updateEventDto.horarioAberturaPortas !== undefined
        ? {
            horarioAberturaPortas: this.normalizeTime(
              updateEventDto.horarioAberturaPortas,
            ),
          }
        : {}),
      ...(updateEventDto.horarioInicioEvento !== undefined
        ? {
            horarioInicioEvento: this.normalizeOptionalTime(
              updateEventDto.horarioInicioEvento,
            ),
          }
        : {}),
      ...(updateEventDto.status !== undefined
        ? { status: updateEventDto.status }
        : {}),
      ...(producer ? { produtor: producer } : {}),
    };

    const event = await this.eventsRepository.preload(partialEvent);

    if (!event) {
      throw new NotFoundException('Evento nao encontrado');
    }

    const saved = await this.eventsRepository.save(event);
    return EventResponseDto.fromEntity(saved);
  }

  async remove(id: string): Promise<void> {
    const event = await this.eventsRepository.findOne({ where: { id } });

    if (!event) {
      throw new NotFoundException('Evento nao encontrado');
    }

    await this.eventsRepository.softRemove(event);
  }

  private async findProducerOrFail(id: string): Promise<ProductionCompany> {
    const producer = await this.productionCompaniesRepository.findOne({
      where: { id },
    });

    if (!producer) {
      throw new NotFoundException('Produtora nao encontrada');
    }

    return producer;
  }

  private normalize(value: string): string {
    return value.trim();
  }

  private normalizeOptional(value?: string): string | null {
    return value !== undefined ? value.trim() || null : null;
  }

  private normalizeState(value: string): string {
    return value.trim().toUpperCase();
  }

  private normalizeTime(value: string): string {
    return value.trim();
  }

  private normalizeOptionalTime(value?: string): string | null {
    return value !== undefined ? value.trim() || null : null;
  }
}
