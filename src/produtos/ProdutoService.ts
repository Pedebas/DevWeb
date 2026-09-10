import { Injectable } from "@nestjs/common";
import { Produto } from "./Produto";
import { PrismaService } from "src/prisma/PrismaService";
import { PrismaClient } from '@prisma/client';

@Injectable()
export class ProdutoService {


    constructor(private prismaService: PrismaService) { }

    async getProduto(id: number) {
        return this.prismaService.produto.findUnique({
            where: {
                id: id
            }
        });
    }

    async getProdutos() {
        return this.prismaService.produto.findMany();
    }

    async createProduto(nomeProduto: string, valor: number) {
        return this.prismaService.produto.create({
            data: {
                nomeProduto: nomeProduto,
                valor: valor    
            }

        });
    }

    async deletarProduto(id: number) {
        await this.prismaService.produto.delete({
            where: {
                id: id
            }
        });
    }

    async deletarTodosProdutos(): Promise<void> {
        try {
        await this.prismaService.$executeRawUnsafe(
            `TRUNCATE TABLE "Produto" RESTART IDENTITY CASCADE;`
    );
    
    } catch (error) {
        console.error('Erro ao reiniciar o banco de dados:', error);
        throw error;
  }
} 
} 
