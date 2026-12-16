import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Inicio } from './inicio';
import { LojaService } from '../services/loja-service';
import { of } from 'rxjs';

describe('Inicio', () => {
  let component: Inicio;
  let fixture: ComponentFixture<Inicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inicio],
      providers: [
        { provide: LojaService, useValue: { obterProdutos: () => of([]) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Inicio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
