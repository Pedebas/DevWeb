import { Module } from '@nestjs/common';
import { EstoqueController } from './EstoqueController';
import { EstoqueService } from './EstoqueService';
import { Estoque } from './Estoque';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[PrismaModule],
  controllers: [EstoqueController],
  providers: [EstoqueService, Estoque],
})
export class EstoqueModule {}
