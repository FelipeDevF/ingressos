import { PartialType } from '@nestjs/swagger';
import { CreateProducerResponsibleDto } from './create-producer-responsible.dto';

export class UpdateProducerResponsibleDto extends PartialType(
  CreateProducerResponsibleDto,
) {}
