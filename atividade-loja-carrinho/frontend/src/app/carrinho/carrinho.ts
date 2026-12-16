import { Component, inject } from '@angular/core';
import { CarrinhoService } from '../services/carrinho-service';

@Component({
  imports: [],
  selector: 'app-carrinho',
  styleUrl: './carrinho.scss',
  templateUrl: './carrinho.html',
})
export class Carrinho {
  protected readonly carrinhoService = inject(CarrinhoService);
  protected readonly quantidade = this.carrinhoService.qtdItens;
}
