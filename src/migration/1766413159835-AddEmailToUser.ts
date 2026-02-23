import { MigrationInterface, QueryRunner } from "typeorm";

export class AddEmailToUser1766413159835 implements MigrationInterface {
    name = 'AddEmailToUser1766413159835'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "age" integer`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "age"`);
    }

}
