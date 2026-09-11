import { BadRequestException, Injectable } from "@nestjs/common";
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
    async diminuirQuantidade(produtoId: number, quantidade: number = 1){
        const temAinda = await this.prismaService.estoque.findUnique({
            where: {produtoId},
        });

        if(!temAinda || temAinda.quantidadeDisponivel < quantidade) 
            throw new BadRequestException('Acabou o estoque do produto')
        
        return this.prismaService.estoque.update({
            where: {produtoId},
            data: {
                quantidadeDisponivel: {
                    decrement: quantidade
                }
            }
        })
    }

    async deletarEstoque(){
        await this.prismaService.estoque.deleteMany();
    }   
    
}
