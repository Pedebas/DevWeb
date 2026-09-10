import { Module } from '@nestjs/common';
import { ProdutoController } from './ProdutoController';
import { ProdutoService } from './ProdutoService';
import { PrismaModule } from 'src/prisma/prisma.module';


@Module({
  imports: [PrismaModule],
  controllers: [ProdutoController],
  providers: [ProdutoService], 
})
export class ProdutoModule {}
