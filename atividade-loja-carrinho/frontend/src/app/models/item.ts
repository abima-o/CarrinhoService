import type { Produto } from './produto';

/** Item do carrinho: um produto e a quantidade selecionada. */
export type Item = {
  id: number;
  produto: Produto;
  quantidade: number;
};
