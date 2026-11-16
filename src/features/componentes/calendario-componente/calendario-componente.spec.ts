import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarioComponente } from './calendario-componente';

describe('CalendarioComponente', () => {
  let component: CalendarioComponente;
  let fixture: ComponentFixture<CalendarioComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarioComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(CalendarioComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
