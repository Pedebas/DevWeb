import { Module } from '@nestjs/common';
import { CompraController } from './CompraController';
import { CompraService } from './CompraService';
import { Compra } from './Compra';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[PrismaModule],
  controllers: [CompraController],
  providers: [CompraService, Compra],
})
export class CompraModule {}
