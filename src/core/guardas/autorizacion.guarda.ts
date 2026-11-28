import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutorizacionServicio } from '../servicio/autorizacion-servicio';

export const AutorizacionGuarda: CanActivateFn = (route, state) => {
  const autorizacionServicio = inject(AutorizacionServicio);
  const enrutador = inject(Router);

  if (autorizacionServicio.obtenerToken()) {
    return true;
  }

  enrutador.navigate(['/inicio']);
  return false;
};
