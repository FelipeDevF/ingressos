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
} from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ProducersService } from './producers.service';
import { CreateProductionCompanyDto } from './dto/create-production-company.dto';
import { ProductionCompanyResponseDto } from './dto/production-company-response.dto';
import { UpdateProductionCompanyDto } from './dto/update-production-company.dto';

@ApiTags('Producers')
@Controller('producers')
export class ProducersController {
  constructor(private readonly producersService: ProducersService) {}

  @Post()
  @ApiOperation({ summary: 'Cria uma nova produtora' })
  @ApiOkResponse({ type: ProductionCompanyResponseDto })
  create(
    @Body() createDto: CreateProductionCompanyDto,
  ): Promise<ProductionCompanyResponseDto> {
    return this.producersService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista todas as produtoras' })
  @ApiOkResponse({ type: ProductionCompanyResponseDto, isArray: true })
  findAll(): Promise<ProductionCompanyResponseDto[]> {
    return this.producersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtem dados de uma produtora' })
  @ApiOkResponse({ type: ProductionCompanyResponseDto })
  findOne(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<ProductionCompanyResponseDto> {
    return this.producersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza dados de uma produtora' })
  @ApiOkResponse({ type: ProductionCompanyResponseDto })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateDto: UpdateProductionCompanyDto,
  ): Promise<ProductionCompanyResponseDto> {
    return this.producersService.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove uma produtora' })
  remove(@Param('id', new ParseUUIDPipe()) id: string): Promise<void> {
    return this.producersService.remove(id);
  }
}
