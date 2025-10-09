import { PartialType } from '@nestjs/swagger';
import { CreateProductionCompanyDto } from './create-production-company.dto';

export class UpdateProductionCompanyDto extends PartialType(
  CreateProductionCompanyDto,
) {}
