import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaisEditarComponente } from './pais-editar-componente';

describe('PaisEditarComponente', () => {
  let component: PaisEditarComponente;
  let fixture: ComponentFixture<PaisEditarComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaisEditarComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(PaisEditarComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
