import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProducersTables1730770000000 implements MigrationInterface {
  name = 'CreateProducersTables1730770000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');

    await queryRunner.query(`
      CREATE TABLE "production_companies" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "nome" character varying(255) NOT NULL,
        "razao_social" character varying(255) NOT NULL,
        "cnpj" character varying(14) NOT NULL,
        "inscricao_estadual" character varying(20),
        "inscricao_municipal" character varying(20),
        "cep" character varying(8) NOT NULL,
        "endereco" character varying(255) NOT NULL,
        "numero" character varying(10) NOT NULL,
        "complemento" character varying(100),
        "bairro" character varying(100) NOT NULL,
        "cidade" character varying(100) NOT NULL,
        "estado" character varying(2) NOT NULL,
        "telefone" character varying(20),
        "celular" character varying(20) NOT NULL,
        "site" character varying(255),
        "email" character varying(150) NOT NULL,
        "data_cadastro" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "data_atualizacao" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_production_companies_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(
      'CREATE UNIQUE INDEX "IDX_PRODUCTION_COMPANIES_CNPJ" ON "production_companies" ("cnpj")',
    );
    await queryRunner.query(
      'CREATE UNIQUE INDEX "IDX_PRODUCTION_COMPANIES_EMAIL" ON "production_companies" ("email")',
    );

    await queryRunner.query(
      "CREATE TYPE \"public\".\"producer_responsibles_perfil_enum\" AS ENUM('Master', 'Gerente', 'Consultor')",
    );

    await queryRunner.query(`
      CREATE TABLE "producer_responsibles" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "nome" character varying(255) NOT NULL,
        "rg" character varying(20),
        "cpf" character varying(11) NOT NULL,
        "endereco" character varying(255) NOT NULL,
        "telefone" character varying(20),
        "celular" character varying(20) NOT NULL,
        "email" character varying(150) NOT NULL,
        "perfil" "public"."producer_responsibles_perfil_enum" NOT NULL,
        "senha" character varying(255) NOT NULL,
        "cadastrar_evento" boolean NOT NULL DEFAULT false,
        "status" boolean NOT NULL DEFAULT true,
        "production_company_id" uuid NOT NULL,
        "data_cadastro" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "data_atualizacao" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_producer_responsibles_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(
      'CREATE UNIQUE INDEX "IDX_PRODUCER_RESPONSIBLES_CPF" ON "producer_responsibles" ("cpf")',
    );
    await queryRunner.query(
      'CREATE UNIQUE INDEX "IDX_PRODUCER_RESPONSIBLES_EMAIL" ON "producer_responsibles" ("email")',
    );

    await queryRunner.query(`
      ALTER TABLE "producer_responsibles"
      ADD CONSTRAINT "FK_producer_responsibles_company"
      FOREIGN KEY ("production_company_id")
      REFERENCES "production_companies"("id")
      ON DELETE CASCADE
      ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'ALTER TABLE "producer_responsibles" DROP CONSTRAINT "FK_producer_responsibles_company"',
    );
    await queryRunner.query(
      'DROP INDEX "public"."IDX_PRODUCER_RESPONSIBLES_EMAIL"',
    );
    await queryRunner.query(
      'DROP INDEX "public"."IDX_PRODUCER_RESPONSIBLES_CPF"',
    );
    await queryRunner.query('DROP TABLE "producer_responsibles"');
    await queryRunner.query(
      'DROP TYPE "public"."producer_responsibles_perfil_enum"',
    );
    await queryRunner.query(
      'DROP INDEX "public"."IDX_PRODUCTION_COMPANIES_EMAIL"',
    );
    await queryRunner.query(
      'DROP INDEX "public"."IDX_PRODUCTION_COMPANIES_CNPJ"',
    );
    await queryRunner.query('DROP TABLE "production_companies"');
  }
}
