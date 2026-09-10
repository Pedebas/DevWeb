import { Controller, Delete, Param, ParseIntPipe, Get, Post, Body } from '@nestjs/common';
import { UserService } from './UserService';

@Controller('usuarios')
export class UserController {
   
    constructor(private readonly userService: UserService) {}

    @Get(':id') 
    umUsuario(@Param('id', ParseIntPipe) id: number){
        return this.userService.buscarPorId(id); 
    }

    @Get() 
    listarTodos() {
        return this.userService.getUsuarios();
    }

    @Post()
    criarUsuario(@Body() body: { nome: string; idade: number }){
        return this.userService.criarUsuario(body.nome, body.idade);
    }

    @Delete(':id')
    deletarUsuario(@Param('id', ParseIntPipe) id: string): void {
        this.userService.deletarUsuario(Number(id));
    }
}
