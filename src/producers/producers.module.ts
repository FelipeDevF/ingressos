import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductionCompany } from './entities/production-company.entity';
import { ProducerResponsible } from './entities/producer-responsible.entity';
import { ProducersController } from './producers.controller';
import { ProducerResponsiblesController } from './producer-responsibles.controller';
import { ProducersService } from './producers.service';
import { ProducerResponsiblesService } from './producer-responsibles.service';

@Module({
  imports: [TypeOrmModule.forFeature([ProductionCompany, ProducerResponsible])],
  controllers: [ProducersController, ProducerResponsiblesController],
  providers: [ProducersService, ProducerResponsiblesService],
  exports: [ProducersService, ProducerResponsiblesService],
})
export class ProducersModule {}
