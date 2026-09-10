import { Body, Controller, Delete, Get, Post } from "@nestjs/common";
import { EstoqueService } from "./EstoqueService";

@Controller('estoque')
export class EstoqueController{

    constructor(private estoqueService: EstoqueService){}

    @Get()
    getEstoqueDisponivelDeTodos(){
        return this.estoqueService.getEstoqueDisponivelDeTodos();
    }

    @Get('id')
    getEstoqueDisponivelPorId(id: number){
        return this.estoqueService.getEstoqueDisponivelPorId(id);
    }

    @Post()
    criarEstoque(@Body() body:{produtoId: number, quantidade: number}){
        return this.estoqueService.adicionarQuantidade(body.produtoId, body.quantidade);
    }

    @Delete()
    async deletarEstoque(){
        await this.estoqueService.deletarEstoque();
    }
}