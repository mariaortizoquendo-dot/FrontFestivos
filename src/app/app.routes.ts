import { Routes } from '@angular/router';
import { Inicio } from '../features/componentes/inicio/inicio';
import { FestivoComponente } from '../features/componentes/festivo-componente/festivo-componente';
import { PaisComponente } from '../features/componentes/pais-componente/pais-componente';
import { TipoFestivoComponente } from '../features/componentes/tipo-festivo-componente/tipo-festivo-componente';
import { CalendarioComponente } from '../features/componentes/calendario-componente/calendario-componente';
import { AutorizacionGuarda } from '../core/guardas/autorizacion.guarda';

export const RUTA_DEFAULT = '/inicio';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'festivos', component: FestivoComponente, canActivate: [AutorizacionGuarda] },
  { path: 'paises', component: PaisComponente, canActivate: [AutorizacionGuarda] },
  { path: 'tipos', component: TipoFestivoComponente, canActivate: [AutorizacionGuarda] },
  { path: 'calendario', component: CalendarioComponente, canActivate: [AutorizacionGuarda] },
];
