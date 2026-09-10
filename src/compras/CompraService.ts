import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/PrismaService";

@Injectable()
export class CompraService {

    constructor(private prismaService: PrismaService) {}

    getComprasPorId(id: number) {
        return this.prismaService.compras.findMany({
            where: {
                id: id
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
                user: {
                    connect: {
                        id: userId
                    }
                },
                produto: {
                    connect: {
                        id: produtoId
                    }
                },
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