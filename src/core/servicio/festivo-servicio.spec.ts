import { TestBed } from '@angular/core/testing';

import { FestivoServicio } from './festivo-servicio';

describe('FestivoServicio', () => {
  let service: FestivoServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FestivoServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

