import { Produto } from "src/produtos/Produto";

export class Compra {
    id: number;
    userId: number;
    produtos: Produto[];
    valorTotal: number;
    dataCompra: Date;

    constructor(
        id: number,
        userId: number,
        produtos: Produto[],
        valorTotal: number,
        dataCompra: Date
    ) {
        this.id = id;
        this.userId = userId;
        this.produtos = produtos;
        this.valorTotal = valorTotal;
        this.dataCompra = dataCompra;
    }
}