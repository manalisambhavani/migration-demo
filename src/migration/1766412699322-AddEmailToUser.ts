import { MigrationInterface, QueryRunner } from "typeorm";

export class AddEmailToUser1766412699322 implements MigrationInterface {
    name = 'AddEmailToUser1766412699322'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "email" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "email"`);
    }

}
