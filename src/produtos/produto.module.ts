import { Module } from '@nestjs/common';
import { ProdutoController } from './ProdutoController';
import { ProdutoService } from './ProdutoService';
import { PrismaModule } from 'src/prisma/prisma.module';
import { EstoqueModule } from 'src/estoque/estoque.module';


@Module({
  imports: [PrismaModule, EstoqueModule],
  controllers: [ProdutoController],
  providers: [ProdutoService], 
})
export class ProdutoModule {}
