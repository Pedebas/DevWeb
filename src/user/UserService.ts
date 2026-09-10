import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/PrismaService";

@Injectable()
export class UserService {

    constructor(private prismaService: PrismaService) {}

    async getUsuarios() {
        return this.prismaService.user.findMany();
    }


    buscarPorId(id: number){
        return this.prismaService.user.findUnique({
            where:{
                id: id
            }
        })
    }

    criarUsuario(nome: string, idade: number){
        return this.prismaService.user.create({
            data:{
                nome: nome,
                idade: idade
            }
        })
    }

    async deletarUsuario(id: number) {
        await this.prismaService.user.delete({
            where:{
                id: id
            }
        })
    }
}