import { computed, Service, signal } from '@angular/core';
import { Item } from '../models/item';

@Service()
export class CarrinhoService {
  // Estado privado gravável e signal somente leitura disponível aos componentes.
  readonly #_itens = signal<Item[]>([]);
  readonly itens = this.#_itens.asReadonly();

  // Quantidade total de unidades (soma das quantidades de cada produto).
  readonly qtdItens = computed(() =>
    this.#_itens().reduce((total, item) => total + item.quantidade, 0)
  );

  // Soma dos preços de cada produto multiplicados pela sua quantidade.
  readonly totalCompra = computed(() =>
    this.#_itens().reduce(
      (total, item) => total + item.produto.preco * item.quantidade,
      0
    )
  );

  constructor() {
    const itensSessao = this.recuperarSessao();
    if (itensSessao) {
      this.#_itens.set(itensSessao);
    }
  }

  /** Adiciona um produto novo ou incrementa a quantidade do já existente. */
  adicionarItem(item: Item): boolean {
    if (this.itemAdicionado(item)) {
      return this.aumentarQuantidade(item.id);
    }

    this.#_itens.update(itens => [...itens, item]);
    this.salvarSessao();
    return true;
  }

  itemAdicionado(item: Item): boolean {
    return this.#_itens().some(atual => atual.id === item.id);
  }

  aumentarQuantidade(itemId: number): boolean {
    let encontrado = false;

    this.#_itens.update(itens =>
      itens.map(item => {
        if (item.id !== itemId) return item;
        encontrado = true;
        return { ...item, quantidade: item.quantidade + 1 };
      })
    );

    if (encontrado) this.salvarSessao();
    return encontrado;
  }

  /** Diminui uma unidade; se chegar a zero, remove o item do carrinho. */
  diminuirQuantidade(itemId: number): boolean {
    let encontrado = false;

    this.#_itens.update(itens => {
      const atual = itens.find(item => item.id === itemId);
      if (!atual) return itens;
      encontrado = true;

      if (atual.quantidade <= 1) {
        return itens.filter(item => item.id !== itemId);
      }

      return itens.map(item => item.id === itemId
        ? { ...item, quantidade: item.quantidade - 1 }
        : item);
    });

    if (encontrado) this.salvarSessao();
    return encontrado;
  }

  removerItem(itemId: number): boolean {
    const encontrado = this.#_itens().some(item => item.id === itemId);
    if (!encontrado) return false;

    this.#_itens.update(itens => itens.filter(item => item.id !== itemId));
    this.salvarSessao();
    return true;
  }

  /** Devolve o valor total atual da compra em reais. */
  obterTotalCompra(): number {
    return this.totalCompra();
  }

  salvarSessao(): void {
    localStorage.setItem('CARRINHO_LOJA_IFRN', JSON.stringify(this.#_itens()));
  }

  recuperarSessao(): Item[] | null {
    const dados = localStorage.getItem('CARRINHO_LOJA_IFRN');
    if (!dados) return null;

    try {
      const itens: unknown = JSON.parse(dados);
      return Array.isArray(itens) ? itens as Item[] : null;
    } catch {
      return null;
    }
  }
}
