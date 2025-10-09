import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEventsTable1730950000000 implements MigrationInterface {
  name = 'CreateEventsTable1730950000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');

    await queryRunner.query(`
      CREATE TABLE "events" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "nome" character varying(255) NOT NULL,
        "local" character varying(255) NOT NULL,
        "endereco" character varying(255) NOT NULL,
        "numero" character varying(10),
        "bairro" character varying(100),
        "cep" character varying(8),
        "cidade" character varying(100) NOT NULL,
        "estado" character varying(2) NOT NULL,
        "data_evento" date NOT NULL,
        "horario_abertura_portas" time NOT NULL,
        "horario_inicio_evento" time,
        "status" boolean NOT NULL DEFAULT true,
        "production_company_id" uuid NOT NULL,
        "data_criacao" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "data_alteracao" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "data_exclusao" TIMESTAMP WITH TIME ZONE,
        CONSTRAINT "PK_events_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(
      'CREATE INDEX "IDX_EVENTS_PRODUCTION_COMPANY" ON "events" ("production_company_id")',
    );

    await queryRunner.query(`
      ALTER TABLE "events"
      ADD CONSTRAINT "FK_events_production_company"
      FOREIGN KEY ("production_company_id")
      REFERENCES "production_companies"("id")
      ON DELETE CASCADE
      ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'ALTER TABLE "events" DROP CONSTRAINT "FK_events_production_company"',
    );
    await queryRunner.query(
      'DROP INDEX "public"."IDX_EVENTS_PRODUCTION_COMPANY"',
    );
    await queryRunner.query('DROP TABLE "events"');
  }
}
