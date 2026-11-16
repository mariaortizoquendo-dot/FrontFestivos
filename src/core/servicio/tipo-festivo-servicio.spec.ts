import { TestBed } from '@angular/core/testing';

import { TipoFestivoServicio } from './tipo-festivo-servicio';

describe('TipoFestivoServicio', () => {
  let service: TipoFestivoServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TipoFestivoServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

