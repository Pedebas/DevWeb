import { Injectable } from "@nestjs/common";
import { Produto } from "./Produto";
import { PrismaService } from "src/prisma/PrismaService";
import { PrismaClient } from '@prisma/client';
import { EstoqueService } from "src/estoque/EstoqueService";

@Injectable()
export class ProdutoService {

    constructor(private prismaService: PrismaService, private estoqueService: EstoqueService) { }

    async getProduto(id: number) {
        return this.prismaService.produto.findUnique({
            where: {
                id: id
            },
            include:{
                estoque: true
            }
        });
    }

    async getProdutos() {
        return this.prismaService.produto.findMany({
            include: {
                estoque: true
            }
        });
    }

    async createProduto(nomeProduto: string, valor: number, quantidadeDisponivel: number) {
    return this.prismaService.produto.create({
        data: {
            nomeProduto: nomeProduto,
            valor: valor,
            estoque: {
                create: {
                    quantidadeDisponivel: quantidadeDisponivel,
                }
            }
        },
        include: {
            estoque: true 
        }
    })}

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
    
