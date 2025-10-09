import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeUserStatusToBoolean1730697200000
  implements MigrationInterface
{
  name = 'ChangeUserStatusToBoolean1730697200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "users" DROP COLUMN "status"');
    await queryRunner.query(
      'ALTER TABLE "users" ADD "status" boolean NOT NULL DEFAULT true',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "users" DROP COLUMN "status"');
    await queryRunner.query(
      "ALTER TABLE \"users\" ADD \"status\" character varying(30) NOT NULL",
    );
  }
}
