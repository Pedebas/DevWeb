/*
  Warnings:

  - Added the required column `produtoId` to the `Compras` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Compras" ADD COLUMN     "produtoId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "Compras" ADD CONSTRAINT "Compras_produtoId_fkey" FOREIGN KEY ("produtoId") REFERENCES "Produto"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
