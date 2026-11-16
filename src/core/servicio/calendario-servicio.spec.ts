import { TestBed } from '@angular/core/testing';

import { CalendarioServicio } from './calendario-servicio';

describe('CalendarioServicio', () => {
  let service: CalendarioServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalendarioServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
