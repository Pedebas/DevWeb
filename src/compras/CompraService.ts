import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/PrismaService";
import { EstoqueService } from "src/estoque/EstoqueService"

@Injectable()
export class CompraService {

    constructor(private prismaService: PrismaService, private estoqueService: EstoqueService) {}
    
    getTodasCompras() {
        return this.prismaService.compras.findMany();
    }

    async getComprasPorUserId(userId: number) {
        return this.prismaService.compras.findMany({
            where: {
                userId
            },
            include: {
                user: true,
                produto: true
            }
        });
    }

    async criarCompra(userId: number, produtoId: number) {

        const produto = await this.prismaService.produto.findUnique({
            where: {
                id: produtoId
            }
        });

        if (!produto) {
            throw new Error("Produto não encontrado");
        }

        return this.prismaService.compras.create({
            data: {
                userId,        
                produtoId,     
                valorTotal: produto.valor,
                dataCompra: new Date() 
        },
            include: {
                user: true,
                produto: true
        }
    });
    }
}