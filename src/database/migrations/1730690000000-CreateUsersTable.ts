import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUsersTable1730690000000 implements MigrationInterface {
  name = 'CreateUsersTable1730690000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
    await queryRunner.query(
      "CREATE TYPE \"public\".\"users_nacionalidade_enum\" AS ENUM('Brasileiro', 'Estrangeiro')",
    );
    await queryRunner.query(
      "CREATE TYPE \"public\".\"users_genero_enum\" AS ENUM('Masculino', 'Feminino', 'Não opinar')",
    );
    await queryRunner.query(
      "CREATE TYPE \"public\".\"users_politica_privacidade_enum\" AS ENUM('Aceita', 'Não')",
    );
    await queryRunner.query(`
      CREATE TABLE \"users\" (
        \"id\" uuid NOT NULL DEFAULT uuid_generate_v4(),
        \"nome_completo\" character varying(255) NOT NULL,
        \"nacionalidade\" \"public\".\"users_nacionalidade_enum\" NOT NULL DEFAULT 'Brasileiro',
        \"celular\" character varying(20) NOT NULL,
        \"genero\" \"public\".\"users_genero_enum\" NOT NULL,
        \"data_nascimento\" date NOT NULL,
        \"cpf\" character varying(14) NOT NULL,
        \"rg\" character varying(20) NOT NULL,
        \"email\" character varying(150) NOT NULL,
        \"senha\" character varying(255) NOT NULL,
        \"status\" character varying(30) NOT NULL,
        \"data_cadastro\" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        \"data_atualizacao\" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        \"politica_privacidade\" \"public\".\"users_politica_privacidade_enum\" NOT NULL,
        \"autorizo_ofertas\" boolean NOT NULL DEFAULT false,
        CONSTRAINT \"PK_users_id\" PRIMARY KEY (\"id\")
      )
    `);
    await queryRunner.query(
      'CREATE UNIQUE INDEX \"IDX_USERS_CPF\" ON \"users\" (\"cpf\")',
    );
    await queryRunner.query(
      'CREATE UNIQUE INDEX \"IDX_USERS_EMAIL\" ON \"users\" (\"email\")',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP INDEX \"public\".\"IDX_USERS_EMAIL\"');
    await queryRunner.query('DROP INDEX \"public\".\"IDX_USERS_CPF\"');
    await queryRunner.query('DROP TABLE \"users\"');
    await queryRunner.query('DROP TYPE \"public\".\"users_politica_privacidade_enum\"');
    await queryRunner.query('DROP TYPE \"public\".\"users_genero_enum\"');
    await queryRunner.query('DROP TYPE \"public\".\"users_nacionalidade_enum\"');
  }
}
