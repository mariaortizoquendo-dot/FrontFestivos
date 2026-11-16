import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FestivoEditarComponente } from './festivo-editar-componente';

describe('FestivoEditarComponente', () => {
  let component: FestivoEditarComponente;
  let fixture: ComponentFixture<FestivoEditarComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FestivoEditarComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(FestivoEditarComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
