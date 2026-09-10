import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { UserModule } from "./user/user.module";
import { PrismaModule } from "./prisma/prisma.module";
import { ProdutoModule } from "./produtos/produto.module";
import { EstoqueModule } from "./estoque/estoque.module";
import { CompraModule } from "./compras/compra.module";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        PrismaModule,
        UserModule,
        ProdutoModule,
        EstoqueModule,
        CompraModule
    ],
})
export class AppModule {}