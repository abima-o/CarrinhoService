import { TestBed } from '@angular/core/testing';
import { CarrinhoService } from './carrinho-service';
import { Produto } from '../models/produto';

describe('CarrinhoService', () => {
  let service: CarrinhoService;

  beforeEach(() => {
    localStorage.removeItem('CARRINHO_LOJA_IFRN');
    TestBed.configureTestingModule({ providers: [CarrinhoService] });
    service = TestBed.inject(CarrinhoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('increments the quantity and computed item count when the same product is added again', () => {
    const produto: Produto = {
      id: 1,
      nome: 'Produto de teste',
      descricao: 'Descrição de teste',
      preco: 10,
      quantidade: 5,
      foto: ''
    };

    service.adicionarItem({ id: produto.id, produto, quantidade: 1 });
    expect(service.qtdItens()).toBe(1);

    service.adicionarItem({ id: produto.id, produto, quantidade: 1 });
    expect(service.itens()).toHaveLength(1);
    expect(service.itens()[0].quantidade).toBe(2);
    expect(service.qtdItens()).toBe(2);
  });

  it('decreases quantity and removes the item when the quantity reaches zero', () => {
    const produto = criarProduto(1, 10);
    service.adicionarItem({ id: 1, produto, quantidade: 1 });
    service.adicionarItem({ id: 1, produto, quantidade: 1 });

    expect(service.diminuirQuantidade(1)).toBe(true);
    expect(service.itens()[0].quantidade).toBe(1);
    expect(service.diminuirQuantidade(1)).toBe(true);
    expect(service.itens()).toHaveLength(0);
    expect(service.qtdItens()).toBe(0);
  });

  it('removes an item by id', () => {
    const produto = criarProduto(1, 10);
    service.adicionarItem({ id: 1, produto, quantidade: 1 });

    expect(service.removerItem(1)).toBe(true);
    expect(service.itens()).toHaveLength(0);
    expect(service.removerItem(1)).toBe(false);
  });

  it('calculates and returns the total purchase amount', () => {
    const primeiro = criarProduto(1, 10);
    const segundo = criarProduto(2, 5);
    service.adicionarItem({ id: 1, produto: primeiro, quantidade: 1 });
    service.adicionarItem({ id: 1, produto: primeiro, quantidade: 1 });
    service.adicionarItem({ id: 2, produto: segundo, quantidade: 1 });

    expect(service.totalCompra()).toBe(25);
    expect(service.obterTotalCompra()).toBe(25);
  });
});

function criarProduto(id: number, preco: number): Produto {
  return {
    id,
    nome: `Produto ${id}`,
    descricao: 'Produto de teste',
    preco,
    quantidade: 10,
    foto: ''
  };
}
