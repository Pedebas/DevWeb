import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { ProdutoService } from "./ProdutoService";

@Controller('produtos')
export class ProdutoController{

    constructor(private produtoService: ProdutoService){
        this.produtoService = produtoService;
    }

    @Get()
    getProdutos(){
        return this.produtoService.getProdutos();
    }

    @Get(':id')
    getProduto(@Param('id', ParseIntPipe) id: number){
        return this.produtoService.getProduto(id);
    }

    @Post()
    criarProduto(@Body() body:{nome: string, valor: number, quantidade: number}){
        return this.produtoService.createProduto(body.nome, body.valor);
    }

    @Delete(':id')
    deletarProduto(@Param('id', ParseIntPipe) id: number): void{
        this.produtoService.deletarProduto(id);
    }

    @Delete()
    deletarTodosProdutos(): void{
        this.produtoService.deletarTodosProdutos();
    }
}