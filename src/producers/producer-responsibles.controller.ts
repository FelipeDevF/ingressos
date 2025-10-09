import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { ProducerResponsiblesService } from './producer-responsibles.service';
import { ProducerResponsibleResponseDto } from './dto/producer-responsible-response.dto';
import { CreateProducerResponsibleDto } from './dto/create-producer-responsible.dto';
import { UpdateProducerResponsibleDto } from './dto/update-producer-responsible.dto';

@ApiTags('Producer Responsibles')
@Controller('producer-responsibles')
export class ProducerResponsiblesController {
  constructor(
    private readonly responsiblesService: ProducerResponsiblesService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Cria um responsavel por uma produtora' })
  @ApiOkResponse({ type: ProducerResponsibleResponseDto })
  create(
    @Body() createDto: CreateProducerResponsibleDto,
  ): Promise<ProducerResponsibleResponseDto> {
    return this.responsiblesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista responsaveis por produtora' })
  @ApiQuery({ name: 'producerId', required: false })
  @ApiQuery({ name: 'includeProducer', required: false, type: Boolean })
  @ApiOkResponse({ type: ProducerResponsibleResponseDto, isArray: true })
  findAll(
    @Query('producerId') producerId?: string,
    @Query('includeProducer') includeProducer?: string,
  ): Promise<ProducerResponsibleResponseDto[]> {
    return this.responsiblesService.findAll({
      producerId,
      includeProducer: includeProducer === 'true',
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtem dados de um responsavel' })
  @ApiQuery({
    name: 'includeProducer',
    required: false,
    type: Boolean,
    description: 'Quando true inclui dados da produtora relacionada',
  })
  @ApiOkResponse({ type: ProducerResponsibleResponseDto })
  findOne(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Query('includeProducer') includeProducer?: string,
  ): Promise<ProducerResponsibleResponseDto> {
    return this.responsiblesService.findOne(id, {
      includeProducer: includeProducer === 'true',
    });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza dados de um responsavel' })
  @ApiOkResponse({ type: ProducerResponsibleResponseDto })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateDto: UpdateProducerResponsibleDto,
  ): Promise<ProducerResponsibleResponseDto> {
    return this.responsiblesService.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove um responsavel' })
  remove(@Param('id', new ParseUUIDPipe()) id: string): Promise<void> {
    return this.responsiblesService.remove(id);
  }
}
