import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProdutoDetalhe } from './produto-detalhe';
import { LojaService } from '../services/loja-service';
import { of } from 'rxjs';

describe('ProdutoDetalhe', () => {
  let component: ProdutoDetalhe;
  let fixture: ComponentFixture<ProdutoDetalhe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdutoDetalhe],
      providers: [
        { provide: LojaService, useValue: { obterProdutoPorId: () => of(undefined) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProdutoDetalhe);
    fixture.componentRef.setInput('id', 1);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
