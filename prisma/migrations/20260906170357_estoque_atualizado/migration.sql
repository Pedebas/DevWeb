/*
  Warnings:

  - The primary key for the `Estoque` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `Estoque` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Estoque" DROP CONSTRAINT "Estoque_pkey",
DROP COLUMN "id";
