import { Produto } from "@prisma/client";

export class Estoque {
    produtoId: number;
    quantidadeDisponivel: number;
    produtos: Produto[];

    constructor(produtoId: number, quantidadeDisponivel: number, produtos: Produto[]) {
        this.produtoId = produtoId;
        this.quantidadeDisponivel = quantidadeDisponivel;
        this.produtos = produtos;
    }
}