import { Controller, Get, Post } from "@nestjs/common";
import { CompraService } from "./CompraService";

@Controller('compra')
export class CompraController {

    constructor(private compraService: CompraService){}

    @Get()
    todasCompras(){
        return this.compraService.getTodasCompras();
    }
    @Get(':id')
    todasComprasPorId(id: number){
        return this.compraService.getComprasPorUserId(id);
    }

    @Post()
    criarCompra(userId: number, produtoId: number){
        return this.compraService.criarCompra(userId, produtoId);
    }
}