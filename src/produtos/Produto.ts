export class Produto{
    id: number;
    nomeProduto: String;
    valor: number;

    constructor(id: number, nomeProduto: String, valor: number){
        this.id = id;
        this.nomeProduto = nomeProduto;
        this.valor = valor;
    }

}