import { Module } from '@nestjs/common';
import { CompraController } from './CompraController';
import { CompraService } from './CompraService';
import { Compra } from './Compra';
import { PrismaModule } from 'src/prisma/prisma.module';
import { EstoqueModule } from 'src/estoque/estoque.module';

@Module({
  imports:[PrismaModule, EstoqueModule],
  controllers: [CompraController],
  providers: [CompraService, Compra],
})
export class CompraModule {}
