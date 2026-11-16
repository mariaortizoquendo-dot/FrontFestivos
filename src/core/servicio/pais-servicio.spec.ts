import { TestBed } from '@angular/core/testing';

import { PaisServicio } from './pais-servicio';

describe('PaisServicio', () => {
  let service: PaisServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaisServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

