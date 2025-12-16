import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  ParseIntPipe,
} from '@nestjs/common';
import { ProdutoService } from './produto.service';
import { Produto } from './entities/produto.entity';

@Controller('/produtos')
export class ProdutoController {

  constructor(private readonly produtoService: ProdutoService) {}

  // GET ALL
  @Get()
  findAll(): Promise<Produto[]> {
    return this.produtoService.findAll();
  }

  // GET BY ID
  @Get('/:id')
  findById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Produto | null> {
    return this.produtoService.findById(id);
  }

  // GET BY NOME
  @Get('/nome/:nome')
  findByNome(@Param('nome') nome: string): Promise<Produto[]> {
    return this.produtoService.findByNome(nome);
  }

  // POST
  @Post()
  create(@Body() produto: Produto): Promise<Produto> {
    return this.produtoService.create(produto);
  }

  // PUT
  @Put()
  update(@Body() produto: Produto): Promise<Produto> {
    return this.produtoService.update(produto);
  }

  // DELETE
  @Delete('/:id')
  delete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.produtoService.delete(id);
  }
}
