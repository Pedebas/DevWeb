import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/PrismaService";

@Injectable()
export class EstoqueService{

    constructor(private prismaService: PrismaService){}

    getEstoqueDisponivelDeTodos(){
        return this.prismaService.estoque.findMany({
            include:{
                produto: true
            }
        });
    }

    getEstoqueDisponivelPorId(produtoId: number){
        return this.prismaService.estoque.findUnique({
            where:{
                produtoId: produtoId
            },
            include:{
                produto: true
            }
        })
    }

    adicionarQuantidade(produtoId: number, quantidade: number) {
        return this.prismaService.estoque.create({
        data: {
            quantidadeDisponivel: quantidade,
            produto:{
                connect:{
                    id: produtoId
                }
            }
        }
    })
}

    async deletarEstoque(){
        await this.prismaService.estoque.deleteMany();
    }   
    
}
