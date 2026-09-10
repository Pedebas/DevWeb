/*
  Warnings:

  - You are about to drop the column `comprasId` on the `Produto` table. All the data in the column will be lost.
  - You are about to drop the column `estoqueId` on the `Produto` table. All the data in the column will be lost.
  - You are about to drop the column `quantidade` on the `Produto` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[produtoId]` on the table `Estoque` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `produtoId` to the `Estoque` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Produto" DROP CONSTRAINT "Produto_comprasId_fkey";

-- DropForeignKey
ALTER TABLE "Produto" DROP CONSTRAINT "Produto_estoqueId_fkey";

-- AlterTable
ALTER TABLE "Estoque" ADD COLUMN     "produtoId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Produto" DROP COLUMN "comprasId",
DROP COLUMN "estoqueId",
DROP COLUMN "quantidade";

-- CreateIndex
CREATE UNIQUE INDEX "Estoque_produtoId_key" ON "Estoque"("produtoId");

-- AddForeignKey
ALTER TABLE "Estoque" ADD CONSTRAINT "Estoque_produtoId_fkey" FOREIGN KEY ("produtoId") REFERENCES "Produto"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
