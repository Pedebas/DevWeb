/*
  Warnings:

  - You are about to drop the `_ComprasToProduto` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `quantidade` to the `Produto` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_ComprasToProduto" DROP CONSTRAINT "_ComprasToProduto_A_fkey";

-- DropForeignKey
ALTER TABLE "_ComprasToProduto" DROP CONSTRAINT "_ComprasToProduto_B_fkey";

-- AlterTable
ALTER TABLE "Produto" ADD COLUMN     "comprasId" INTEGER,
ADD COLUMN     "estoqueId" INTEGER,
ADD COLUMN     "quantidade" INTEGER NOT NULL;

-- DropTable
DROP TABLE "_ComprasToProduto";

-- AddForeignKey
ALTER TABLE "Produto" ADD CONSTRAINT "Produto_estoqueId_fkey" FOREIGN KEY ("estoqueId") REFERENCES "Estoque"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Produto" ADD CONSTRAINT "Produto_comprasId_fkey" FOREIGN KEY ("comprasId") REFERENCES "Compras"("id") ON DELETE SET NULL ON UPDATE CASCADE;
